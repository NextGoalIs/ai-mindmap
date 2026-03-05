export interface MapNode {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  children?: MapNode[];
}

export const mindmapData: MapNode = {
  id: "root",
  title: "AI 학습 로드맵",
  description:
    "AI 시대에 개발자 또는 기획자로서 필요한 AI 역량을 단계별로 학습하는 전체적인 로드맵입니다.",
  isCompleted: true,
  children: [
    {
      id: "agentic_ai",
      title: "에이전틱 AI 및 오케스트레이션",
      description:
        "단순한 생성형 AI 활용을 넘어 주도적으로 문제를 해결하는 Agent 모델을 이해하고, 다수의 에이전트를 조율하는 기법을 배웁니다.",
      isCompleted: false,
      children: [
        {
          id: "agentic_1",
          title: "프롬프트 엔지니어링 심화",
          description:
            "ReAct, Tree of Thoughts 등 고급 프롬프팅 기법과 컨텍스트 관리 전략을 학습합니다.",
          isCompleted: false,
          children: [
            {
              id: "agentic_1_1",
              title: "ReAct 기법 이해",
              description:
                "추론(Reasoning)과 행동(Action)을 결합하여 복잡한 문제를 단계별로 풀어나가는 원리를 배웁니다.",
              isCompleted: false,
              children: [
                {
                  id: "agentic_1_1_1",
                  title: "LangChain을 활용한 ReAct 구현",
                  description:
                    "LangChain 프레임워크를 이용해 직접 ReAct 에이전트를 코딩하고 외부 도구(Tool)를 연동해 봅니다.",
                  isCompleted: false,
                },
                {
                  id: "agentic_1_1_2",
                  title: "프롬프트 디버깅 및 평가",
                  description:
                    "에이전트의 잘못된 행동이나 환각(Hallucination)을 분석하고 수정하는 기법을 익힙니다.",
                  isCompleted: false,
                },
              ],
            },
            {
              id: "agentic_1_2",
              title: "Tree of Thoughts (ToT)",
              description:
                "다양한 추론 경로를 탐색하고 평가하여 최적의 해답을 찾는 다중 경로 프롬프트 전략입니다.",
              isCompleted: false,
              children: [
                {
                  id: "agentic_1_2_1",
                  title: "복잡한 추론 문제 해결",
                  description:
                    "알고리즘 문제나 논리적 판단이 필요한 태스크에서 ToT를 적용하여 정확도를 높이는 실습을 진행합니다.",
                  isCompleted: false,
                },
              ],
            },
          ],
        },
        {
          id: "agentic_2",
          title: "멀티 에이전트 협업",
          description:
            "AutoGen, CrewAI 등의 프레임워크를 활용하여 여러 AI 에이전트가 역할을 나누어 협력하는 시스템을 구축합니다.",
          isCompleted: false,
          children: [
            {
              id: "agentic_2_1",
              title: "AutoGen 프레임워크",
              description:
                "Microsoft의 AutoGen을 이용해 대화형 멀티 에이전트 아키텍처를 설계하는 방법을 배웁니다.",
              isCompleted: false,
              children: [
                {
                  id: "agentic_2_1_1",
                  title: "에이전트 간 역할 정의 및 통신",
                  description:
                    "개발자, 테스터, 코드 리뷰어 등으로 역할을 분담하고 에이전트 간의 자동 통신 프로토콜을 설정합니다.",
                  isCompleted: false,
                },
              ],
            },
            {
              id: "agentic_2_2",
              title: "CrewAI 프레임워크",
              description:
                "팀 단위의 협업을 모델링하기 쉬운 CrewAI 프레임워크의 개념과 활용 사례를 다룹니다.",
              isCompleted: false,
              children: [
                {
                  id: "agentic_2_2_1",
                  title: "태스크 기반 콜라보레이션",
                  description:
                    "복잡한 비즈니스 로직을 여러 태스크로 쪼개고 각 에이전트에게 할당하여 데이터 처리 파이프라인을 자동화합니다.",
                  isCompleted: false,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "rag_vdb",
      title: "RAG 및 벡터 데이터베이스",
      description:
        "내부 문서를 기반으로 답변을 생성하는 RAG 시스템의 원리를 이해하고, 이를 위한 벡터 데이터베이스의 활용법을 익힙니다.",
      isCompleted: false,
      children: [
        {
          id: "rag_1",
          title: "임베딩 모델의 이해",
          description:
            "텍스트나 이미지를 벡터 공간에 매핑하는 모델의 작동 원리와 차원 축소에 대해 학습합니다.",
          isCompleted: false,
          children: [
            {
              id: "rag_1_1",
              title: "텍스트 임베딩 원리",
              description:
                "단어와 문장이 고차원 벡터로 변환되는 과정과 Semantic Search(의미 기반 검색)의 원리를 배웁니다.",
              isCompleted: false,
              children: [
                {
                  id: "rag_1_1_1",
                  title: "코사인 유사도와 거리 측정",
                  description:
                    "벡터 간의 유사도를 측정하는 다양한 수학적 기법(코사인, L2 등)을 이해하고 파이썬으로 실습합니다.",
                  isCompleted: false,
                },
              ],
            },
            {
              id: "rag_1_2",
              title: "차원 축소 및 최적화",
              description:
                "임베딩의 차원을 줄이거나 연산을 최적화하여 인색싱 시간과 검색 속도를 높이는 방법을 다룹니다.",
              isCompleted: false,
              children: [
                {
                  id: "rag_1_2_1",
                  title: "모델 경량화 기법",
                  description:
                    "Quantization(양자화) 기술을 이용해 모델과 벡터 크기를 줄이는 실무 지식을 배웁니다.",
                  isCompleted: false,
                },
              ],
            },
          ],
        },
        {
          id: "rag_2",
          title: "오픈소스 Vector DB",
          description:
            "Chroma, Milvus 등 오픈소스 벡터 데이터베이스를 구축하고 RAG 파이프라인과 연동합니다.",
          isCompleted: false,
          children: [
            {
              id: "rag_2_1",
              title: "Chroma DB 활용",
              description:
                "Python/JS 환경에서 다루기 쉬운 로컬 중심의 Chroma DB 셋업과 데이터 삽입 및 기본 쿼리를 학습합니다.",
              isCompleted: false,
              children: [
                {
                  id: "rag_2_1_1",
                  title: "로컬 환경 셋업 및 인덱싱",
                  description:
                    "PDF 문서 등을 적절한 크기로 분할(Chunking)하여 벡터로 변환 후 Chroma 데이터베이스에 저장합니다.",
                  isCompleted: false,
                },
                {
                  id: "rag_2_1_2",
                  title: "메타데이터 필터링",
                  description:
                    "문서의 작성일, 카테고리 등 메타데이터를 추가하고 하이브리드 검색 시 필터 조건을 적용해봅니다.",
                  isCompleted: false,
                },
              ],
            },
            {
              id: "rag_2_2",
              title: "Milvus 기초",
              description:
                "대규모 프로덕션 서비스에 적합한 Milvus의 아키텍처를 이해하고 클러스터를 구성합니다.",
              isCompleted: false,
              children: [
                {
                  id: "rag_2_2_1",
                  title: "도커 기반 배포 및 검색 연동",
                  description:
                    "Docker Compose를 활용해 빠르고 파워풀한 Milvus 환경을 띄우고 수백만 건의 데이터를 효율적으로 검색합니다.",
                  isCompleted: false,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "vibe_coding",
      title: "바이브 코딩 및 AI 기반 개발 프로세스",
      description:
        "AI 코딩 어시스턴트들과 상호작용하며 직관적이고 빠르게 코드를 작성하는 프로세스와 도구를 배웁니다.",
      isCompleted: false,
      children: [
        {
          id: "vibe_1",
          title: "AI Pair Programming",
          description:
            "Copilot, Cursor, Codeium 등의 도구를 도입하여 페어 프로그래밍을 하듯 생산성을 높입니다.",
          isCompleted: false,
          children: [
            {
              id: "vibe_1_1",
              title: "Cursor 에디터 활용",
              description:
                "IDE 수준에 기가 막히게 통합된 AI 기능을 최대한 활용하여 생산성 향상 플로우를 창출합니다.",
              isCompleted: false,
              children: [
                {
                  id: "vibe_1_1_1",
                  title: "컨텍스트 인식 및 인라인 생성",
                  description:
                    "@키워드를 활용해 특정 파일 및 공식 문서를 참조시키고, Ctrl+K로 인라인 수정을 지시하는 노하우를 습득합니다.",
                  isCompleted: false,
                },
                {
                  id: "vibe_1_1_2",
                  title: "Composer를 통한 자동화",
                  description:
                    "Composer 등에 여러 파일 수정을 위임하고 에러 로그 복붙만으로 대부분의 이슈를 해결하는 워크플로우를 배웁니다.",
                  isCompleted: false,
                },
              ],
            },
            {
              id: "vibe_1_2",
              title: "Github Copilot 고급",
              description:
                "기본적인 자동 완성을 넘어 Github 환경 내 Copilot Chat을 이용해 리팩토링 및 문서화를 매끄럽게 수행합니다.",
              isCompleted: false,
              children: [
                {
                  id: "vibe_1_2_1",
                  title: "Workspace 컨텍스트 추론",
                  description:
                    "오픈된 단일 파일 외에도 전체 워크스페이스 컨텍스트를 활용한 거시적인 시스템 구조 조언을 받는 방법을 배웁니다.",
                  isCompleted: false,
                },
              ],
            },
          ],
        },
        {
          id: "vibe_2",
          title: "자동화 테스팅",
          description:
            "AI를 활용하여 유닛 테스트 및 E2E 테스트 코드를 자동으로 생성하고 유지보수합니다.",
          isCompleted: false,
          children: [
            {
              id: "vibe_2_1",
              title: "유닛 테스트 자동 생성",
              description:
                "복잡한 비즈니스 로직에 대해 AI가 테스트 코드를 즉각적으로 작성해주는 기법을 경험합니다.",
              isCompleted: false,
              children: [
                {
                  id: "vibe_2_1_1",
                  title: "AI 기반 엣지 케이스 발견",
                  description:
                    "개발자가 미처 생각하지 못한 예외 케이스나 경계값을 AI가 도출하도록 프롬프트를 구성합니다.",
                  isCompleted: false,
                },
              ],
            },
            {
              id: "vibe_2_2",
              title: "E2E 테스트 시나리오 도출",
              description:
                "Cypress나 Playwright 등을 이용한 사용자 시나리오 기반 프론트엔드 통합 행동 테스트를 구축합니다.",
              isCompleted: false,
              children: [
                {
                  id: "vibe_2_2_1",
                  title: "Playwright 연동 및 자동화",
                  description:
                    "AI의 도움을 받아 자연어로 지정한 브라우저 상호작용 코드를 빠르게 생성하고 실행결과를 검증합니다.",
                  isCompleted: false,
                },
                {
                  id: "vibe_2_2_2",
                  title: "CI/CD 파이프라인 통합",
                  description:
                    "Github Actions 등과 연계하여 AI가 제안/작성한 테스트들이 PR에서 자동으로 100% 검증되도록 만듭니다.",
                  isCompleted: false,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
