import { useState, useRef, useEffect } from "react";
import DashboardLayout from "../layouts/dashboard-layout";
import { Card, CardBody, CardHeader, Button, Chip } from "@heroui/react";
import { Send, Bot, User, AlertCircle, CheckCircle2, Info } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  severity?: "info" | "warning" | "danger";
}

interface QuickAction {
  id: string;
  label: string;
  emoji: string;
}

const quickActions: QuickAction[] = [
  { id: "symptoms", label: "J'ai des symptômes", emoji: "🤒" },
  { id: "prevention", label: "Comment me protéger ?", emoji: "🛡️" },
  { id: "vaccine", label: "Info vaccination", emoji: "💉" },
  { id: "centers", label: "Trouver un centre", emoji: "📍" }
];

const symptomQuestions = [
  {
    question: "Avez-vous de la fièvre (>38°C) ?",
    responses: ["Oui", "Non", "Je ne sais pas"]
  },
  {
    question: "Ressentez-vous des douleurs musculaires ou articulaires ?",
    responses: ["Oui, intenses", "Oui, légères", "Non"]
  },
  {
    question: "Avez-vous une toux ?",
    responses: ["Oui, sèche", "Oui, grasse", "Non"]
  }
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "Bonjour ! Je suis votre assistant santé Vacci+. Je peux vous aider à évaluer vos symptômes, vous donner des conseils de prévention et vous orienter vers les ressources adaptées. Comment puis-je vous aider aujourd'hui ?",
      timestamp: new Date(),
      severity: "info"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentFlow, setCurrentFlow] = useState<string | null>(null);
  const [symptomAnswers, setSymptomAnswers] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (content: string, type: "user" | "bot", severity?: "info" | "warning" | "danger") => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      severity
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const simulateBotResponse = (userMessage: string) => {
    setIsTyping(true);
    setTimeout(() => {
      let botResponse = "";
      let severity: "info" | "warning" | "danger" | undefined = "info";

      // Analyse simple des mots-clés
      const lowerMessage = userMessage.toLowerCase();

      if (lowerMessage.includes("fièvre") || lowerMessage.includes("température")) {
        botResponse = "La fièvre est un symptôme courant de la grippe. Si elle dépasse 39°C ou persiste plus de 3 jours, consultez un médecin. En attendant, reposez-vous et hydratez-vous bien.";
        severity = "warning";
      } else if (lowerMessage.includes("toux")) {
        botResponse = "La toux est fréquente avec la grippe. Si elle s'accompagne de difficultés respiratoires ou de douleurs thoraciques, consultez rapidement un médecin.";
        severity = "warning";
      } else if (lowerMessage.includes("vaccin")) {
        botResponse = "Le vaccin contre la grippe est recommandé chaque année, surtout pour les personnes à risque. Vous pouvez vous faire vacciner dans votre pharmacie ou chez votre médecin. Souhaitez-vous trouver un centre près de chez vous ?";
        severity = "info";
      } else if (lowerMessage.includes("douleur")) {
        botResponse = "Les douleurs musculaires et articulaires sont typiques de la grippe. Du paracétamol peut aider à les soulager. Si elles sont très intenses ou persistent, consultez un médecin.";
        severity = "warning";
      } else {
        botResponse = "Je comprends votre question. Pour mieux vous aider, pourriez-vous préciser vos symptômes ? Vous pouvez aussi utiliser les boutons rapides ci-dessous.";
        severity = "info";
      }

      addMessage(botResponse, "bot", severity);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    addMessage(inputValue, "user");
    simulateBotResponse(inputValue);
    setInputValue("");
  };

  const handleQuickAction = (actionId: string) => {
    switch (actionId) {
      case "symptoms":
        addMessage("J'ai des symptômes", "user");
        setCurrentFlow("symptoms");
        setSymptomAnswers([]);
        setTimeout(() => {
          addMessage(
            "Je vais vous poser quelques questions pour évaluer vos symptômes. " + symptomQuestions[0].question,
            "bot",
            "info"
          );
          setIsTyping(false);
        }, 1000);
        break;
      case "prevention":
        addMessage("Comment me protéger ?", "user");
        setTimeout(() => {
          addMessage(
            "Pour vous protéger de la grippe :\n\n• Vaccinez-vous chaque année\n• Lavez-vous régulièrement les mains\n• Portez un masque en cas de symptômes\n• Évitez les contacts proches avec les personnes malades\n• Aérez régulièrement les pièces",
            "bot",
            "info"
          );
          setIsTyping(false);
        }, 1000);
        break;
      case "vaccine":
        addMessage("Info vaccination", "user");
        setTimeout(() => {
          addMessage(
            "La vaccination est gratuite pour les personnes à risque (>65 ans, femmes enceintes, personnes avec maladies chroniques). Pour les autres, elle coûte environ 6€. Elle est disponible en pharmacie sans ordonnance.",
            "bot",
            "info"
          );
          setIsTyping(false);
        }, 1000);
        break;
      case "centers":
        addMessage("Trouver un centre", "user");
        setTimeout(() => {
          addMessage(
            "Je peux vous aider à trouver un centre de vaccination près de chez vous. Rendez-vous sur la page 'Points de vaccination' pour voir la carte interactive et les disponibilités.",
            "bot",
            "info"
          );
          setIsTyping(false);
        }, 1000);
        break;
    }
  };

  const handleSymptomResponse = (response: string, questionIndex: number) => {
    addMessage(response, "user");
    const newAnswers = [...symptomAnswers, response];
    setSymptomAnswers(newAnswers);

    if (questionIndex < symptomQuestions.length - 1) {
      setTimeout(() => {
        addMessage(symptomQuestions[questionIndex + 1].question, "bot", "info");
        setIsTyping(false);
      }, 1000);
    } else {
      // Analyse finale
      setTimeout(() => {
        const hasFever = newAnswers[0] === "Oui";
        const hasBodyPain = newAnswers[1]?.includes("Oui");
        const hasCough = newAnswers[2]?.includes("Oui");

        let diagnosis = "";
        let severity: "info" | "warning" | "danger" = "info";

        if (hasFever && hasBodyPain && hasCough) {
          diagnosis = "⚠️ Vos symptômes sont compatibles avec la grippe.\n\nRecommandations :\n• Restez chez vous et reposez-vous\n• Hydratez-vous abondamment\n• Prenez du paracétamol si nécessaire\n• Consultez un médecin si les symptômes s'aggravent ou persistent plus de 3 jours\n• Portez un masque si vous devez sortir";
          severity = "warning";
        } else if (hasFever || hasBodyPain || hasCough) {
          diagnosis = "ℹ️ Vous présentez quelques symptômes qui pourraient indiquer un état grippal.\n\nRecommandations :\n• Surveillez l'évolution de vos symptômes\n• Reposez-vous\n• Si la situation empire, consultez un médecin";
          severity = "info";
        } else {
          diagnosis = "✅ Vos symptômes ne semblent pas indiquer une grippe pour le moment.\n\nPensez toutefois à vous faire vacciner si ce n'est pas déjà fait !";
          severity = "info";
        }

        addMessage(diagnosis, "bot", severity);
        setCurrentFlow(null);
        setSymptomAnswers([]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const getSeverityIcon = (severity?: string) => {
    switch (severity) {
      case "warning":
        return <AlertCircle className="w-4 h-4 text-warning" />;
      case "danger":
        return <AlertCircle className="w-4 h-4 text-danger" />;
      case "info":
        return <Info className="w-4 h-4 text-primary" />;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Assistant Santé IA</h1>
          <p className="text-default-600">
            Évaluez vos symptômes et obtenez des conseils personnalisés
          </p>
        </div>

        {/* Disclaimer */}
        <Card className="border border-warning/20 bg-warning/5 shadow-none">
          <CardBody className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground">
                <strong>Important :</strong> Cet assistant ne remplace pas un avis médical professionnel.
                En cas de symptômes graves ou persistants, consultez un médecin.
              </p>
            </div>
          </CardBody>
        </Card>

        {/* Chat Card */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">Conversation</h2>
            </div>
          </CardHeader>
          <CardBody className="p-0">
            {/* Messages */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.type === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[70%] rounded-lg p-4 ${
                      message.type === "user"
                        ? "bg-primary text-white"
                        : message.severity === "warning"
                        ? "bg-warning/10 border border-warning/20"
                        : message.severity === "danger"
                        ? "bg-danger/10 border border-danger/20"
                        : "bg-default-100 border border-default-200"
                    }`}
                  >
                    {message.type === "bot" && message.severity && (
                      <div className="flex items-center gap-2 mb-2">
                        {getSeverityIcon(message.severity)}
                      </div>
                    )}
                    <p className={`text-sm whitespace-pre-line ${message.type === "user" ? "text-white" : "text-foreground"}`}>
                      {message.content}
                    </p>
                    <p className={`text-xs mt-2 ${message.type === "user" ? "text-white/70" : "text-default-500"}`}>
                      {message.timestamp.toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>
                  </div>
                  {message.type === "user" && (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}

              {/* Symptom Responses */}
              {currentFlow === "symptoms" && symptomAnswers.length < symptomQuestions.length && (
                <div className="flex gap-2 flex-wrap">
                  {symptomQuestions[symptomAnswers.length].responses.map((response) => (
                    <Button
                      key={response}
                      size="sm"
                      variant="bordered"
                      className="border-default-200"
                      onPress={() => handleSymptomResponse(response, symptomAnswers.length)}
                    >
                      {response}
                    </Button>
                  ))}
                </div>
              )}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-default-100 rounded-lg p-4 border border-default-200">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-default-400 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-default-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2 h-2 bg-default-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {!currentFlow && (
              <div className="border-t border-default-200 p-4">
                <p className="text-xs text-default-500 mb-3">Actions rapides :</p>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action) => (
                    <Button
                      key={action.id}
                      size="sm"
                      variant="flat"
                      className="border border-default-200"
                      onPress={() => handleQuickAction(action.id)}
                    >
                      <span className="mr-1">{action.emoji}</span>
                      {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t border-default-200 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Posez votre question..."
                  className="flex-1 px-4 py-2 border border-default-200 rounded-lg focus:outline-none focus:border-primary bg-background text-foreground"
                  disabled={currentFlow === "symptoms"}
                />
                <Button
                  color="primary"
                  className="shadow-none"
                  isIconOnly
                  onPress={handleSendMessage}
                  isDisabled={!inputValue.trim() || currentFlow === "symptoms"}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
}
