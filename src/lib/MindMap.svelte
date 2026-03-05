<script lang="ts">
  import { onMount } from 'svelte';
  import * as d3 from 'd3';
  import { mindmapData, type MapNode } from '../data/mindmapData';
  import * as Drawer from "$lib/components/ui/drawer/index.js";

  let svgElement: SVGSVGElement;
  let gElement: SVGGElement;

  interface LayoutNode {
    id: string;
    x: number;
    y: number;
    data: MapNode;
  }

  let nodes: LayoutNode[] = $state([]);
  let links: { source: LayoutNode; target: LayoutNode }[] = $state([]);

  let isDrawerOpen = $state(false);
  let selectedNode = $state<MapNode | null>(null);
  let hasDragged = false;

  function handleNodeClick(node: LayoutNode, event?: MouseEvent) {
    if (hasDragged) {
      hasDragged = false;
      return;
    }
    selectedNode = node.data;
    isDrawerOpen = true;
  }

  function draggable(element: SVGElement, layoutNode: LayoutNode) {
    const drag = d3.drag<SVGElement, unknown>()
      .on('start', () => {
        hasDragged = false;
        d3.select(element).raise(); // 드래그 중인 노드를 맨 위로(z-index 비슷하게)
      })
      .on('drag', (event) => {
        hasDragged = true;
        
        // 현재 잡고 있는 해당 노드 (1개)만 이동
        layoutNode.x += event.dx;
        layoutNode.y += event.dy;
        
        // Svelte 5 반응성 강제 트리거 (연결선인 path 태그가 즉각적으로 리렌더링되게 함)
        links = [...links];
      });

    d3.select(element).call(drag);

    return {
      destroy() {
        d3.select(element).on('.drag', null);
      }
    };
  }

  function computeLayout() {
    const root = d3.hierarchy(mindmapData);
    const childrenNodes = root.children || [];
    
    // 3개 가지를 사방으로 펼치기 위한 각도 (0: 오른쪽, 120: 왼쪽아래, 240: 왼쪽위)
    const branchAngles = [0, 120, 240];
    
    let allNodes: LayoutNode[] = [];
    let allLinks: { source: LayoutNode; target: LayoutNode }[] = [];
    
    const rootNode: LayoutNode = {
      id: root.data.id,
      x: 0,
      y: 0,
      data: root.data
    };
    allNodes.push(rootNode);

    childrenNodes.forEach((child, index) => {
      // 각 가지(branch)별 독립적인 트리 생성 (노드 간 상하, 깊이별 수평 간격 적용)
      // 글씨가 길어져 겹치지 않도록 수평 간격을 320으로 띄우고 수직 간격도 넓힘
      const treeLayout = d3.tree<MapNode>().nodeSize([70, 320]);
        
      const childRoot = d3.hierarchy(child.data);
      treeLayout(childRoot);
      
      const angle = (branchAngles[index] || 0) * (Math.PI / 180);
      const descendants = childRoot.descendants();
      
      const mappedNodes = descendants.map(d => {
        // D3 Tree의 x는 수직, y는 수평(깊이)을 의미합니다. 수평 트리로 만들기 위해 축을 변경합니다.
        const px = (d.y || 0) + 200; // 중심으로부터 거리 (루트 노드와의 간격 확보)
        const py = (d.x || 0);
        
        // 각도에 맞춰 회전 변환
        const rx = px * Math.cos(angle) - py * Math.sin(angle);
        const ry = px * Math.sin(angle) + py * Math.cos(angle);
        
        return {
          originalNode: d,
          layoutNode: {
            id: d.data.id,
            x: rx,
            y: ry,
            data: d.data
          }
        };
      });
      
      const layoutMap = new Map<string, LayoutNode>();
      mappedNodes.forEach(item => {
        layoutMap.set(item.originalNode.data.id, item.layoutNode);
        allNodes.push(item.layoutNode);
      });
      
      const subtreeLinks = childRoot.links();
      subtreeLinks.forEach(link => {
        allLinks.push({
          source: layoutMap.get(link.source.data.id)!,
          target: layoutMap.get(link.target.data.id)!
        });
      });
      
      // 중앙 루트 부모와 각 서브루트 연결
      allLinks.push({
        source: rootNode,
        target: layoutMap.get(childRoot.data.id)!
      });
    });

    nodes = allNodes;
    links = allLinks;
  }

  onMount(() => {
    computeLayout();

    if (svgElement && gElement) {
      // d3-zoom 을 활용한 마우스 휠 축소/확대, 드래그 위치 이동 구현
      const zoom = d3.zoom<SVGSVGElement, unknown>()
        .scaleExtent([0.2, 3])
        .on('zoom', (event) => {
          d3.select(gElement).attr('transform', event.transform.toString());
        });
        
      d3.select(svgElement)
        .call(zoom)
        .call(zoom.transform, d3.zoomIdentity.translate(window.innerWidth / 2, window.innerHeight / 2));
    }
  });

  // 한글/영문 길이를 감안하여 근사치로 노드 넓이를 계산하는 함수
  function calcNodeWidth(title: string, isRoot: boolean) {
    let width = 0;
    for (let i = 0; i < title.length; i++) {
      // 한글 등 유니코드는 약 14px, 영문/공백 등은 약 8.5px 배정
      width += title.charCodeAt(i) > 255 ? 14 : 8.5;
    }
    const finalWidth = width + 40; // 양옆 여백 20px씩 추가
    return Math.max(isRoot ? 180 : 130, finalWidth);
  }
</script>

<svg class="w-screen h-screen bg-slate-50 dark:bg-slate-900 cursor-grab active:cursor-grabbing" bind:this={svgElement}>
  <g bind:this={gElement}>
    <!-- 연결선 (Edges) -->
    {#each links as link (link.target.id)}
      <path
        d="M {link.source.x},{link.source.y} C {(link.source.x + link.target.x)/2},{link.source.y} {(link.source.x + link.target.x)/2},{link.target.y} {link.target.x},{link.target.y}"
        fill="none"
        stroke={link.target.data.isCompleted ? "#22c55e" : "#cbd5e1"}
        stroke-width={link.target.data.id === 'root' ? "0" : "3"}
        class="transition-colors duration-500 ease-in-out"
      />
    {/each}
    
    <!-- 노드 (Nodes) -->
    {#each nodes as node (node.id)}
      {@const nodeWidth = calcNodeWidth(node.data.title, node.data.id === 'root')}
      <g 
        use:draggable={node}
        transform="translate({node.x}, {node.y})" 
        class="hover:scale-105 transition-transform duration-200 cursor-pointer"
        onclick={(e) => handleNodeClick(node, e)}
        role="button"
        tabindex="0"
        onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleNodeClick(node); }}
      >
        <rect
          x={-(nodeWidth / 2)}
          y="-22"
          width={nodeWidth}
          height="44"
          rx="12"
          class={`transition-colors duration-500 shadow-sm
            ${node.data.isCompleted ? 'fill-green-500' : 'fill-white dark:fill-gray-800'}
          `}
          stroke={node.data.isCompleted ? '#16a34a' : '#94a3b8'}
          stroke-dasharray={node.data.isCompleted ? '0' : '4'}
          stroke-width="2"
        />
        <text
          x="0"
          y="5"
          text-anchor="middle"
          class={`text-sm font-medium pointer-events-none select-none
            ${node.data.isCompleted ? 'fill-white' : 'fill-slate-700 dark:fill-slate-300'}
          `}
        >
          {node.data.title}
        </text>
      </g>
    {/each}
  </g>
</svg>

<Drawer.Root direction="right" bind:open={isDrawerOpen}>
  <Drawer.Content>
    <Drawer.Header>
      <div class="flex items-center space-x-3 mb-2">
        <Drawer.Title class="text-xl font-bold">{selectedNode?.title}</Drawer.Title>
        {#if selectedNode}
          {#if selectedNode.isCompleted}
            <span class="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">완료됨</span>
          {:else}
            <span class="inline-flex items-center rounded-md bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/10">학습 전</span>
          {/if}
        {/if}
      </div>
      <Drawer.Description class="text-left leading-relaxed">
        {selectedNode?.description || '상세 내용이 없습니다.'}
      </Drawer.Description>
    </Drawer.Header>
    <div class="px-4 py-4 mt-auto">
      <!-- 하단에 추가 정보가 필요하면 이곳에 넣습니다 -->
    </div>
    <Drawer.Footer>
      <Drawer.Close class="w-full sm:w-auto">닫기</Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
