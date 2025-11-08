import { BarChart2, Sparkles, Mail, FileText } from "lucide-react";

export const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Invoice Creation",
    description:
      "Paste any text, email, or receipt, and let our AI instantly generate a complete, professional invoice for you.",
    gradient: "from-[#2dd4bf] to-[#14b8a6]",
    iconBg: "bg-[#2dd4bf]/10",
    iconColor: "text-[#2dd4bf]",
  },
  {
    icon: BarChart2,
    title: "AI-Powered Dashboard",
    description:
      "Get smart, actionable insights about your business finances, generated automatically by AI.",
    gradient: "from-[#1e3a5f] to-[#2c5282]",
    iconBg: "bg-[#1e3a5f]/10",
    iconColor: "text-[#1e3a5f]",
  },
  {
    icon: Mail,
    title: "Smart Reminders",
    description:
      "Automatically generate polite and effective payment reminder emails for overdue invoices.",
    gradient: "from-[#2dd4bf] to-[#14b8a6]",
    iconBg: "bg-[#2dd4bf]/10",
    iconColor: "text-[#2dd4bf]",
  },
  {
    icon: FileText,
    title: "Easy Invoice Management",
    description:
      "Easily manage all your invoices, track payments, and send reminders for overdue payments effortlessly.",
    gradient: "from-[#1e3a5f] to-[#2c5282]",
    iconBg: "bg-[#1e3a5f]/10",
    iconColor: "text-[#1e3a5f]",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "This app saved me hours of work. I can now create and send invoices in minutes!",
    author: "Jane Doe",
    title: "Freelance Designer",
    avatar: "https://placehold.co/100x100/2dd4bf/ffffff?text=JD",
    borderColor: "border-[#2dd4bf]",
    accentColor: "text-[#2dd4bf]",
  },
  {
    quote:
      "The best invoicing app I have ever used. Simple, intuitive, and powerful.",
    author: "John Smith",
    title: "Small Business Owner",
    avatar: "https://placehold.co/100x100/1e3a5f/ffffff?text=JS",
    borderColor: "border-[#1e3a5f]",
    accentColor: "text-[#1e3a5f]",
  },
  {
    quote:
      "I love the dashboard and reporting features. It helps me keep track of my finances easily.",
    author: "Peter Jones",
    title: "Consultant",
    avatar: "https://placehold.co/100x100/2dd4bf/ffffff?text=PJ",
    borderColor: "border-[#2dd4bf]",
    accentColor: "text-[#2dd4bf]",
  },
];

export const FAQS = [
  {
    question: "How does the AI invoice creation work?",
    answer:
      "Simply define a new field that contains invoice details—like an email, a task or a file.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes, you can try our platform for free for 14 days. If you quit, you will provided full access.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "Of course. Our pricing scales with your company. Chat to our friendly team to find a plan that works for you.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We understand things change. You can cancel your plan at any time and won't be billed next month.",
  },
  {
    question: "Are new slots to added to an invoice?",
    answer:
      "Yes, you can add new, update items, and even attach files to your invoices.",
  },
  {
    question: "How does billing work?",
    answer:
      "Your account is billed monthly per user seat. You can upgrade via webhook, and a receipt will be sent via email.",
  },
  {
    question: "How do I change my account email?",
    answer:
      "You can change your account email from your profile settings page.",
  },
];
