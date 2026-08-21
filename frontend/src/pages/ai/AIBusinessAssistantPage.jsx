import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Factory,
  Lightbulb,
  PackageSearch,
  Plus,
  Search,
  Send,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  Warehouse,
  X,
  Zap,
} from "lucide-react";

import "../../styles/ai/AIBusinessAssistantPage.css";

/* ========================================
   QUICK QUESTIONS
   ======================================== */

const quickQuestions = [
  {
    id: "QQ-001",
    icon: Factory,
    category: "Production",
    question:
      "Which machines require immediate attention?",
    description:
      "Review utilization, downtime, rejection and efficiency.",
  },
  {
    id: "QQ-002",
    icon: Warehouse,
    category: "Inventory",
    question:
      "Which raw materials may run low soon?",
    description:
      "Analyse available stock against current production requirements.",
  },
  {
    id: "QQ-003",
    icon: ShoppingCart,
    category: "Sales",
    question:
      "Which customers contribute the most revenue?",
    description:
      "Review customer-wise sales and revenue contribution.",
  },
  {
    id: "QQ-004",
    icon: PackageSearch,
    category: "Purchase",
    question:
      "Which suppliers need performance review?",
    description:
      "Compare delivery reliability, purchase value and pending orders.",
  },
];

/* ========================================
   BUSINESS INSIGHTS
   ======================================== */

const businessInsights = [
  {
    id: "BI-001",
    type: "Critical",
    module: "Production",
    icon: AlertTriangle,
    title:
      "Machine EX-08 requires operational review",
    description:
      "Utilization is below the preferred level while downtime and rejection remain comparatively high.",
    metric: "44%",
    metricLabel: "Utilization",
    action: "Review Machine",
  },
  {
    id: "BI-002",
    type: "Warning",
    module: "Inventory",
    icon: Warehouse,
    title:
      "Nylon raw material approaching reorder level",
    description:
      "Current stock may become insufficient if scheduled production continues at the present consumption rate.",
    metric: "620 KG",
    metricLabel: "Available",
    action: "Review Inventory",
  },
  {
    id: "BI-003",
    type: "Positive",
    module: "Sales",
    icon: TrendingUp,
    title:
      "Monthly sales performance is improving",
    description:
      "Current sales momentum is above the previous reporting period with stronger order conversion.",
    metric: "+8.4%",
    metricLabel: "Growth",
    action: "View Sales",
  },
  {
    id: "BI-004",
    type: "Information",
    module: "Purchase",
    icon: PackageSearch,
    title:
      "Three purchase orders require follow-up",
    description:
      "Expected delivery dates are approaching and supplier confirmation should be reviewed.",
    metric: "3",
    metricLabel: "Purchase Orders",
    action: "View Purchase",
  },
];

/* ========================================
   SUGGESTED ACTIONS
   ======================================== */

const suggestedActions = [
  {
    id: "SA-001",
    priority: "High",
    title:
      "Review EX-08 production allocation",
    description:
      "Consider reallocating urgent production until machine performance improves.",
    module: "Production",
    icon: Factory,
  },
  {
    id: "SA-002",
    priority: "High",
    title:
      "Prepare nylon material replenishment",
    description:
      "Review open purchase orders and upcoming nylon production requirements.",
    module: "Inventory",
    icon: Warehouse,
  },
  {
    id: "SA-003",
    priority: "Medium",
    title:
      "Follow up delayed supplier confirmations",
    description:
      "Three purchase orders are approaching their expected delivery dates.",
    module: "Purchase",
    icon: PackageSearch,
  },
  {
    id: "SA-004",
    priority: "Medium",
    title:
      "Review high-value customer opportunities",
    description:
      "Recent order activity indicates opportunities for repeat business.",
    module: "CRM",
    icon: Users,
  },
];

/* ========================================
   RECENT QUESTIONS
   ======================================== */

const recentQuestions = [
  {
    id: "RQ-001",
    question:
      "Show production bottlenecks for this month",
    category: "Production",
    time: "12 min ago",
  },
  {
    id: "RQ-002",
    question:
      "Which inventory items are below preferred stock?",
    category: "Inventory",
    time: "34 min ago",
  },
  {
    id: "RQ-003",
    question:
      "Summarise current sales performance",
    category: "Sales",
    time: "1 hr ago",
  },
  {
    id: "RQ-004",
    question:
      "Which customers need follow-up?",
    category: "CRM",
    time: "2 hrs ago",
  },
];

/* ========================================
   AI RESPONSE GENERATOR
   TEMPORARY FRONTEND LOGIC
   ======================================== */

const generateAssistantResponse = (
  question
) => {
  const query =
    question.toLowerCase();

  if (
    query.includes("machine") ||
    query.includes("production") ||
    query.includes("downtime")
  ) {
    return {
      title:
        "Production performance summary",
      answer:
        "Current production indicators suggest that Machine EX-08 requires the highest attention. Its utilization is significantly lower than the preferred operating range, while downtime and rejection are comparatively high.",
      points: [
        "Review EX-08 machine condition and downtime reasons.",
        "Check whether urgent orders are currently allocated to EX-08.",
        "Consider temporary production reallocation if another compatible machine is available.",
        "Review die-change and maintenance schedules before the next production cycle.",
      ],
      module: "Production",
      confidence: "High",
    };
  }

  if (
    query.includes("inventory") ||
    query.includes("stock") ||
    query.includes("raw material")
  ) {
    return {
      title:
        "Inventory risk summary",
      answer:
        "Current sample inventory indicators show that nylon raw material should be reviewed first. Available quantity is approaching the preferred reorder level relative to scheduled production requirements.",
      points: [
        "Confirm available physical stock.",
        "Check material already committed to open production orders.",
        "Review pending purchase orders.",
        "Prepare replenishment if projected stock falls below the safety level.",
      ],
      module: "Inventory",
      confidence: "High",
    };
  }

  if (
    query.includes("sales") ||
    query.includes("revenue") ||
    query.includes("customer")
  ) {
    return {
      title:
        "Sales and customer summary",
      answer:
        "Sales momentum is currently positive in the sample analytics. The next useful review is customer-wise revenue contribution, repeat-order activity and open opportunities.",
      points: [
        "Identify top revenue-contributing customers.",
        "Review customers with recent repeat orders.",
        "Check quotations that have not yet converted.",
        "Prioritise high-value CRM follow-ups.",
      ],
      module: "Sales",
      confidence: "Medium",
    };
  }

  if (
    query.includes("purchase") ||
    query.includes("supplier")
  ) {
    return {
      title:
        "Purchase and supplier summary",
      answer:
        "Purchase monitoring currently indicates that three purchase orders require follow-up as their expected delivery dates are approaching.",
      points: [
        "Confirm expected dispatch dates with suppliers.",
        "Check whether delayed materials affect production planning.",
        "Review supplier delivery performance.",
        "Escalate critical raw-material requirements.",
      ],
      module: "Purchase",
      confidence: "High",
    };
  }

  return {
    title:
      "Business analysis summary",
    answer:
      "I can analyse operational information across production, inventory, sales, purchase and CRM. The current frontend uses demonstration data, while the final assistant will use live ERP data through backend APIs.",
    points: [
      "Ask about production performance or machine utilization.",
      "Ask about stock levels and material requirements.",
      "Ask about sales, revenue or customers.",
      "Ask about suppliers and purchase activity.",
    ],
    module: "General",
    confidence: "Preview",
  };
};

function AIBusinessAssistantPage() {
  const [
    question,
    setQuestion,
  ] = useState("");

  const [
    conversation,
    setConversation,
  ] = useState([]);

  const [
    insightFilter,
    setInsightFilter,
  ] = useState("All");

  const [
    selectedInsight,
    setSelectedInsight,
  ] = useState(null);

  const [
    isThinking,
    setIsThinking,
  ] = useState(false);

  /* ========================================
     FILTERED INSIGHTS
     ======================================== */

  const filteredInsights =
    useMemo(() => {
      if (
        insightFilter === "All"
      ) {
        return businessInsights;
      }

      return businessInsights.filter(
        (item) =>
          item.module ===
          insightFilter
      );
    }, [insightFilter]);

  /* ========================================
     ASK ASSISTANT
     ======================================== */

  const askAssistant = (
    customQuestion
  ) => {
    const finalQuestion =
      (
        customQuestion ??
        question
      ).trim();

    if (!finalQuestion) {
      return;
    }

    const userMessage = {
      id: `USER-${Date.now()}`,
      role: "user",
      text: finalQuestion,
    };

    setConversation(
      (current) => [
        ...current,
        userMessage,
      ]
    );

    setQuestion("");
    setIsThinking(true);

    window.setTimeout(() => {
      const response =
        generateAssistantResponse(
          finalQuestion
        );

      const assistantMessage = {
        id: `AI-${Date.now()}`,
        role: "assistant",
        ...response,
      };

      setConversation(
        (current) => [
          ...current,
          assistantMessage,
        ]
      );

      setIsThinking(false);
    }, 550);
  };

  /* ========================================
     KEYBOARD SUBMIT
     ======================================== */

  const handleKeyDown = (
    event
  ) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      askAssistant();
    }
  };

  return (
    <div className="ai-business-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="ai-business-header">
        <div>
          <p className="ai-business-eyebrow">
            Intelligence & Automation
          </p>

          <h1>
            AI Business Assistant
          </h1>

          <p>
            Ask questions across your
            operations and turn ERP data
            into faster business
            decisions, alerts and
            recommended actions.
          </p>
        </div>

        <div className="ai-business-status-card">
          <div className="ai-business-status-icon">
            <BrainCircuit
              size={18}
            />
          </div>

          <div>
            <span>
              Assistant Status
            </span>

            <strong>
              Ready to Analyse
            </strong>
          </div>

          <div className="ai-business-live-dot" />
        </div>
      </section>

      {/* ========================================
          HERO / ASK AREA
          ======================================== */}

      <section className="ai-business-hero">
        <div className="ai-business-hero-content">
          <div className="ai-business-hero-badge">
            <Sparkles size={14} />
            PlantAura Intelligence
          </div>

          <h2>
            What would you like to know
            about your business?
          </h2>

          <p>
            Ask about production,
            inventory, sales, purchase,
            customers, suppliers or
            operational performance.
          </p>

          <div className="ai-business-question-box">
            <div className="ai-business-question-input">
              <Bot size={19} />

              <textarea
                rows="1"
                value={question}
                onChange={(event) =>
                  setQuestion(
                    event.target.value
                  )
                }
                onKeyDown={
                  handleKeyDown
                }
                placeholder="Ask PlantAura about your business..."
              />

              {question && (
                <button
                  type="button"
                  className="ai-business-clear-button"
                  onClick={() =>
                    setQuestion("")
                  }
                  aria-label="Clear question"
                >
                  <X size={15} />
                </button>
              )}

              <button
                type="button"
                className="ai-business-send-button"
                disabled={
                  !question.trim() ||
                  isThinking
                }
                onClick={() =>
                  askAssistant()
                }
              >
                <Send size={15} />
                Ask AI
              </button>
            </div>

            <div className="ai-business-question-footer">
              <span>
                <Zap size={12} />
                Ask operational questions
                in natural language
              </span>

              <span>
                Enter to send
              </span>
            </div>
          </div>
        </div>

        <div className="ai-business-hero-visual">
          <div className="ai-business-orbit orbit-one" />

          <div className="ai-business-orbit orbit-two" />

          <div className="ai-business-brain">
            <BrainCircuit
              size={40}
            />
          </div>

          <div className="ai-business-floating-chip production">
            <Factory size={14} />

            <span>
              Production
            </span>
          </div>

          <div className="ai-business-floating-chip inventory">
            <Warehouse size={14} />

            <span>
              Inventory
            </span>
          </div>

          <div className="ai-business-floating-chip sales">
            <TrendingUp size={14} />

            <span>
              Sales
            </span>
          </div>

          <div className="ai-business-floating-chip purchase">
            <PackageSearch
              size={14}
            />

            <span>
              Purchase
            </span>
          </div>
        </div>
      </section>

      {/* ========================================
          QUICK QUESTIONS
          ======================================== */}

      <section className="ai-business-panel">
        <div className="ai-business-panel-header">
          <div>
            <h2>
              Quick Questions
            </h2>

            <p>
              Start with common
              operational questions.
            </p>
          </div>

          <span>
            <Sparkles size={12} />
            AI Suggestions
          </span>
        </div>

        <div className="ai-business-quick-grid">
          {quickQuestions.map(
            (item) => {
              const Icon =
                item.icon;

              return (
                <button
                  key={item.id}
                  type="button"
                  className="ai-business-quick-card"
                  onClick={() =>
                    askAssistant(
                      item.question
                    )
                  }
                >
                  <div className="ai-business-quick-top">
                    <div className="ai-business-quick-icon">
                      <Icon
                        size={18}
                      />
                    </div>

                    <ArrowRight
                      size={15}
                    />
                  </div>

                  <span>
                    {item.category}
                  </span>

                  <strong>
                    {item.question}
                  </strong>

                  <p>
                    {
                      item.description
                    }
                  </p>
                </button>
              );
            }
          )}
        </div>
      </section>

      {/* ========================================
          CONVERSATION
          ======================================== */}

      {(conversation.length >
        0 ||
        isThinking) && (
        <section className="ai-business-panel">
          <div className="ai-business-panel-header">
            <div>
              <h2>
                Assistant Conversation
              </h2>

              <p>
                Current business analysis
                session.
              </p>
            </div>

            <button
              type="button"
              className="ai-business-text-button"
              onClick={() => {
                setConversation(
                  []
                );
                setIsThinking(
                  false
                );
              }}
            >
              Clear Conversation
            </button>
          </div>

          <div className="ai-business-conversation">
            {conversation.map(
              (message) =>
                message.role ===
                "user" ? (
                  <UserMessage
                    key={
                      message.id
                    }
                    message={
                      message
                    }
                  />
                ) : (
                  <AssistantMessage
                    key={
                      message.id
                    }
                    message={
                      message
                    }
                  />
                )
            )}

            {isThinking && (
              <div className="ai-business-message assistant">
                <div className="ai-business-message-avatar">
                  <Bot size={17} />
                </div>

                <div className="ai-business-thinking">
                  <div>
                    <span />
                    <span />
                    <span />
                  </div>

                  <p>
                    Analysing business
                    information...
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ========================================
          AI INSIGHTS
          ======================================== */}

      <section className="ai-business-panel">
        <div className="ai-business-panel-header ai-business-insight-header">
          <div>
            <h2>
              AI Business Insights
            </h2>

            <p>
              Important observations
              detected across business
              modules.
            </p>
          </div>

          <div className="ai-business-filter-group">
            {[
              "All",
              "Production",
              "Inventory",
              "Sales",
              "Purchase",
            ].map(
              (filter) => (
                <button
                  key={filter}
                  type="button"
                  className={
                    insightFilter ===
                    filter
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setInsightFilter(
                      filter
                    )
                  }
                >
                  {filter}
                </button>
              )
            )}
          </div>
        </div>

        <div className="ai-business-insight-grid">
          {filteredInsights.map(
            (item) => {
              const Icon =
                item.icon;

              return (
                <article
                  key={item.id}
                  className={`ai-business-insight-card ${item.type.toLowerCase()}`}
                >
                  <div className="ai-business-insight-top">
                    <div
                      className={`ai-business-insight-icon ${item.type.toLowerCase()}`}
                    >
                      <Icon
                        size={18}
                      />
                    </div>

                    <div className="ai-business-insight-badges">
                      <span>
                        {
                          item.module
                        }
                      </span>

                      <span
                        className={`severity ${item.type.toLowerCase()}`}
                      >
                        {item.type}
                      </span>
                    </div>
                  </div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {
                      item.description
                    }
                  </p>

                  <div className="ai-business-insight-bottom">
                    <div>
                      <strong>
                        {
                          item.metric
                        }
                      </strong>

                      <span>
                        {
                          item.metricLabel
                        }
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedInsight(
                          item
                        )
                      }
                    >
                      {item.action}

                      <ChevronRight
                        size={14}
                      />
                    </button>
                  </div>
                </article>
              );
            }
          )}
        </div>
      </section>

      {/* ========================================
          ACTIONS + RECENT QUESTIONS
          ======================================== */}

      <section className="ai-business-double-grid">
        {/* SUGGESTED ACTIONS */}

        <div className="ai-business-panel">
          <div className="ai-business-panel-header">
            <div>
              <h2>
                Suggested Actions
              </h2>

              <p>
                Recommended next steps
                based on current
                indicators.
              </p>
            </div>

            <span>
              {
                suggestedActions.length
              }{" "}
              Actions
            </span>
          </div>

          <div className="ai-business-action-list">
            {suggestedActions.map(
              (item) => {
                const Icon =
                  item.icon;

                return (
                  <div
                    key={item.id}
                    className="ai-business-action-item"
                  >
                    <div className="ai-business-action-icon">
                      <Icon
                        size={17}
                      />
                    </div>

                    <div className="ai-business-action-content">
                      <div className="ai-business-action-top">
                        <div>
                          <span>
                            {
                              item.module
                            }
                          </span>

                          <strong>
                            {
                              item.title
                            }
                          </strong>
                        </div>

                        <span
                          className={`ai-business-priority ${item.priority.toLowerCase()}`}
                        >
                          {
                            item.priority
                          }
                        </span>
                      </div>

                      <p>
                        {
                          item.description
                        }
                      </p>
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* RECENT QUESTIONS */}

        <div className="ai-business-panel">
          <div className="ai-business-panel-header">
            <div>
              <h2>
                Recent Questions
              </h2>

              <p>
                Quickly revisit recent
                business queries.
              </p>
            </div>

            <Clock3 size={17} />
          </div>

          <div className="ai-business-recent-list">
            {recentQuestions.map(
              (item) => (
                <button
                  key={item.id}
                  type="button"
                  className="ai-business-recent-item"
                  onClick={() =>
                    askAssistant(
                      item.question
                    )
                  }
                >
                  <div className="ai-business-recent-icon">
                    <Search
                      size={15}
                    />
                  </div>

                  <div>
                    <span>
                      {
                        item.category
                      }
                    </span>

                    <strong>
                      {
                        item.question
                      }
                    </strong>

                    <p>
                      {item.time}
                    </p>
                  </div>

                  <ChevronRight
                    size={15}
                  />
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* ========================================
          CAPABILITIES
          ======================================== */}

      <section className="ai-business-capabilities">
        <div className="ai-business-capability-heading">
          <div className="ai-business-capability-icon">
            <Lightbulb
              size={19}
            />
          </div>

          <div>
            <h2>
              What PlantAura AI Can
              Analyse
            </h2>

            <p>
              One assistant across your
              ERP operations.
            </p>
          </div>
        </div>

        <div className="ai-business-capability-grid">
          <Capability
            icon={
              <Factory size={17} />
            }
            title="Production"
            text="Output, machines, downtime, rejection and production bottlenecks."
          />

          <Capability
            icon={
              <Warehouse
                size={17}
              />
            }
            title="Inventory"
            text="Stock levels, consumption, shortages and replenishment requirements."
          />

          <Capability
            icon={
              <TrendingUp
                size={17}
              />
            }
            title="Sales"
            text="Revenue, orders, customers, quotations and sales performance."
          />

          <Capability
            icon={
              <PackageSearch
                size={17}
              />
            }
            title="Purchase"
            text="Suppliers, purchase orders, delivery status and procurement risks."
          />

          <Capability
            icon={
              <Users size={17} />
            }
            title="CRM"
            text="Customers, leads, follow-ups and relationship opportunities."
          />

          <Capability
            icon={
              <BarChart3
                size={17}
              />
            }
            title="Analytics"
            text="Cross-module trends, comparisons, exceptions and management insights."
          />
        </div>
      </section>

      {/* ========================================
          DEVELOPMENT NOTICE
          ======================================== */}

      <section className="ai-business-development-note">
        <div>
          <BrainCircuit
            size={19}
          />

          <div>
            <strong>
              AI Integration Architecture
            </strong>

            <p>
              This interface is prepared
              for backend integration.
              Final responses will use
              authenticated ERP data,
              analytics services and
              permission-aware business
              context instead of the
              temporary frontend
              demonstration logic.
            </p>
          </div>
        </div>

        <span>
          Frontend Ready
        </span>
      </section>

      {/* ========================================
          INSIGHT MODAL
          ======================================== */}

      {selectedInsight && (
        <div
          className="ai-business-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedInsight(
                null
              );
            }
          }}
        >
          <div className="ai-business-modal">
            <div className="ai-business-modal-header">
              <div>
                <p>
                  AI BUSINESS INSIGHT
                </p>

                <h2>
                  {
                    selectedInsight.module
                  }
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedInsight(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="ai-business-modal-body">
              <div
                className={`ai-business-modal-alert ${selectedInsight.type.toLowerCase()}`}
              >
                <AlertTriangle
                  size={20}
                />

                <div>
                  <span>
                    {
                      selectedInsight.type
                    }{" "}
                    Insight
                  </span>

                  <h3>
                    {
                      selectedInsight.title
                    }
                  </h3>

                  <p>
                    {
                      selectedInsight.description
                    }
                  </p>
                </div>
              </div>

              <div className="ai-business-modal-metric">
                <span>
                  {
                    selectedInsight.metricLabel
                  }
                </span>

                <strong>
                  {
                    selectedInsight.metric
                  }
                </strong>
              </div>

              <div className="ai-business-modal-analysis">
                <div className="ai-business-modal-analysis-icon">
                  <BrainCircuit
                    size={19}
                  />
                </div>

                <div>
                  <strong>
                    Recommended Analysis
                  </strong>

                  <p>
                    Review the related
                    operational records,
                    compare the current
                    value with historical
                    performance and
                    confirm the underlying
                    ERP transactions
                    before taking a final
                    operational decision.
                  </p>
                </div>
              </div>

              <div className="ai-business-modal-checklist">
                <h4>
                  Recommended Steps
                </h4>

                <ModalStep
                  text="Review the related ERP records and recent activity."
                />

                <ModalStep
                  text="Confirm whether the issue affects any urgent or high-priority orders."
                />

                <ModalStep
                  text="Compare current performance with the previous reporting period."
                />

                <ModalStep
                  text="Assign follow-up responsibility if operational action is required."
                />
              </div>
            </div>

            <div className="ai-business-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedInsight(
                    null
                  )
                }
              >
                Close
              </button>

              <button
                type="button"
                className="primary"
                onClick={() => {
                  askAssistant(
                    `Analyse this ${selectedInsight.module} issue: ${selectedInsight.title}`
                  );

                  setSelectedInsight(
                    null
                  );
                }}
              >
                <Sparkles
                  size={14}
                />
                Analyse with AI
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========================================
   USER MESSAGE
   ======================================== */

function UserMessage({
  message,
}) {
  return (
    <div className="ai-business-message user">
      <div className="ai-business-user-message">
        <span>
          You
        </span>

        <p>
          {message.text}
        </p>
      </div>

      <div className="ai-business-message-avatar user">
        U
      </div>
    </div>
  );
}

/* ========================================
   ASSISTANT MESSAGE
   ======================================== */

function AssistantMessage({
  message,
}) {
  return (
    <div className="ai-business-message assistant">
      <div className="ai-business-message-avatar">
        <Bot size={17} />
      </div>

      <div className="ai-business-assistant-response">
        <div className="ai-business-response-top">
          <div>
            <span>
              PlantAura AI
            </span>

            <strong>
              {message.title}
            </strong>
          </div>

          <div className="ai-business-confidence">
            <CheckCircle2
              size={12}
            />

            {
              message.confidence
            }{" "}
            Confidence
          </div>
        </div>

        <p className="ai-business-response-answer">
          {message.answer}
        </p>

        <div className="ai-business-response-points">
          {message.points.map(
            (point, index) => (
              <div
                key={`${message.id}-${index}`}
              >
                <span>
                  {index + 1}
                </span>

                <p>
                  {point}
                </p>
              </div>
            )
          )}
        </div>

        <div className="ai-business-response-footer">
          <span>
            <BarChart3
              size={12}
            />

            {
              message.module
            }{" "}
            Analysis
          </span>

          <span>
            Demonstration response
          </span>
        </div>
      </div>
    </div>
  );
}

/* ========================================
   CAPABILITY
   ======================================== */

function Capability({
  icon,
  title,
  text,
}) {
  return (
    <div className="ai-business-capability">
      <div>
        {icon}
      </div>

      <strong>
        {title}
      </strong>

      <p>
        {text}
      </p>
    </div>
  );
}

/* ========================================
   MODAL STEP
   ======================================== */

function ModalStep({
  text,
}) {
  return (
    <div className="ai-business-modal-step">
      <CheckCircle2
        size={15}
      />

      <span>
        {text}
      </span>
    </div>
  );
}

export default AIBusinessAssistantPage;