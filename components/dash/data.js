export const ROLES = {
  admin: { label: "Admin", name: "Rahim Uddin", title: "Managing Director", email: "admin@bgh.demo", desc: "Full access to every module, report and setting.", nav: ["overview","projects","customers","leads","visits","bookings","payments","expenses","contractors","imports","employees","attendance","leave","salary","documents","reports","settings"] },
  sales: { label: "Sales Manager", name: "Nusrat Jahan", title: "Head of Sales", email: "sales@bgh.demo", desc: "Leads, site visits, bookings and unit availability.", nav: ["overview","projects","customers","leads","visits","bookings","documents","reports"] },
  accountant: { label: "Accountant", name: "Tanvir Ahmed", title: "Finance & Accounts", email: "accounts@bgh.demo", desc: "Collections, installments, expenses and payroll.", nav: ["overview","payments","expenses","contractors","imports","salary","reports"] },
  hr: { label: "HR Manager", name: "Farhana Akter", title: "Human Resources", email: "hr@bgh.demo", desc: "Employees, attendance, leave and salary.", nav: ["overview","employees","attendance","leave","salary","documents","reports"] },
};

export const GROUPS = [
  { t: "Main", k: ["overview"] },
  { t: "Property & Sales", k: ["projects", "customers", "leads", "visits", "bookings"] },
  { t: "Finance", k: ["payments", "expenses", "contractors"] },
  { t: "Import Business", k: ["imports"] },
  { t: "People & HR", k: ["employees", "attendance", "leave", "salary"] },
  { t: "More", k: ["documents", "reports", "settings"] },
];
export const NAV = {
  imports: { label: "Import Business", icon: "building" },
  customers: { label: "Customers", icon: "users" },
  visits: { label: "Site Visits", icon: "building" },
  expenses: { label: "Expenses", icon: "cash" },
  contractors: { label: "Contractors", icon: "id" },
  attendance: { label: "Attendance", icon: "check" },
  leave: { label: "Leave Requests", icon: "file" },
  documents: { label: "Documents", icon: "file" },
  settings: { label: "Settings", icon: "grid" },
  overview: { label: "Overview", icon: "grid" },
  projects: { label: "Projects & Units", icon: "building" },
  leads: { label: "Leads (CRM)", icon: "users" },
  bookings: { label: "Bookings", icon: "file" },
  payments: { label: "Payments", icon: "wallet" },
  employees: { label: "Employees", icon: "id" },
  salary: { label: "Salary & Payroll", icon: "cash" },
  reports: { label: "Reports", icon: "chart" },
};

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const SALES = [2.1, 2.6, 2.4, 3.2, 3.8, 3.5, 4.4, 4.1, 5.0, 5.6, 5.2, 6.4]; // $M
export const COLLECT = [1.6, 1.9, 2.2, 2.4, 2.9, 3.1, 3.4, 3.3, 3.9, 4.4, 4.6, 5.1];
export const EXPENSE = [1.1, 1.2, 1.3, 1.5, 1.6, 1.6, 1.9, 1.8, 2.1, 2.3, 2.2, 2.6];
export const BOOKINGS = [6, 8, 7, 10, 12, 11, 14, 13, 16, 18, 17, 21];

export const LEAD_SOURCES = [
  { label: "Facebook", value: 38, color: "#1d4ed8" },
  { label: "Website", value: 24, color: "#e4002b" },
  { label: "Referral", value: 18, color: "#0f9d74" },
  { label: "Walk-in", value: 12, color: "#f59e0b" },
  { label: "Phone", value: 8, color: "#7c3aed" },
];

export const FUNNEL = [
  { label: "New leads", value: 420 },
  { label: "Contacted", value: 318 },
  { label: "Site visit", value: 176 },
  { label: "Negotiation", value: 92 },
  { label: "Booked", value: 54 },
];

export const PROJECTS = [
  { name: "Bismillah Golden Tower", area: "Uttara, Sector 7", progress: 68, units: 96, sold: 61, handover: "Dec 2027", status: "Under construction" },
  { name: "Golden Heights", area: "Uttara, Sector 11", progress: 92, units: 64, sold: 58, handover: "Jun 2026", status: "Finishing" },
  { name: "Green Valley Plots", area: "Purbachal", progress: 100, units: 120, sold: 97, handover: "Ready", status: "Ready plots" },
  { name: "Lakeview Residence", area: "Banani", progress: 24, units: 48, sold: 17, handover: "2029", status: "Foundation" },
];

export const STAGES = ["New", "Contacted", "Site visit", "Negotiation", "Booked"];
export const LEADS = [
  { id: 1, name: "Md. Kamal Hossain", interest: "3 Bed Flat · Tower", budget: "$85K", src: "Facebook", agent: "Sumon", stage: 0 },
  { id: 2, name: "Sharmin Sultana", interest: "Residential plot", budget: "$60K", src: "Website", agent: "Nusrat", stage: 0 },
  { id: 3, name: "Rafiq Islam", interest: "Villa · Purbachal", budget: "$210K", src: "Referral", agent: "Sumon", stage: 1 },
  { id: 4, name: "Tasnim Rahman", interest: "2 Bed Flat · Heights", budget: "$70K", src: "Facebook", agent: "Imran", stage: 1 },
  { id: 5, name: "Anwar Karim", interest: "4 Bed Flat · Tower", budget: "$130K", src: "Walk-in", agent: "Nusrat", stage: 2 },
  { id: 6, name: "Mitu Akter", interest: "2 Bed Flat · Tower", budget: "$75K", src: "Phone", agent: "Imran", stage: 2 },
  { id: 7, name: "Jahid Hasan", interest: "Commercial space", budget: "$320K", src: "Referral", agent: "Sumon", stage: 3 },
  { id: 8, name: "Lipi Khatun", interest: "3 Bed Flat · Heights", budget: "$90K", src: "Facebook", agent: "Nusrat", stage: 3 },
  { id: 9, name: "Dr. Sabbir Ahmed", interest: "Penthouse · Tower", budget: "$280K", src: "Referral", agent: "Nusrat", stage: 4 },
  { id: 10, name: "Farzana Yasmin", interest: "3 Bed Flat · Heights", budget: "$88K", src: "Website", agent: "Imran", stage: 4 },
];

export const AGENTS = [
  { name: "Nusrat", value: 18 },
  { name: "Sumon", value: 14 },
  { name: "Imran", value: 11 },
  { name: "Rubel", value: 8 },
];

// unit map: 8 floors x 6 units
const st = ["sold", "sold", "booked", "available", "sold", "available", "hold", "sold", "available", "booked", "sold", "sold"];
export const UNITS = Array.from({ length: 8 }, (_, f) =>
  Array.from({ length: 6 }, (_, u) => ({ id: `${8 - f}${String.fromCharCode(65 + u)}`, status: st[(f * 5 + u * 3) % st.length] }))
);

export const BOOKINGS_LIST = [
  { id: "BK-1042", customer: "Dr. Sabbir Ahmed", unit: "Tower · 8A Penthouse", amount: "$280,000", paid: 45, date: "12 Dec", status: "Confirmed" },
  { id: "BK-1041", customer: "Farzana Yasmin", unit: "Heights · 5C", amount: "$88,000", paid: 30, date: "10 Dec", status: "Confirmed" },
  { id: "BK-1040", customer: "Md. Alamgir", unit: "Tower · 3B", amount: "$76,000", paid: 20, date: "08 Dec", status: "Pending" },
  { id: "BK-1039", customer: "Rokeya Begum", unit: "Plots · P-47", amount: "$58,000", paid: 100, date: "05 Dec", status: "Completed" },
  { id: "BK-1038", customer: "Shahin Alam", unit: "Heights · 2D", amount: "$69,000", paid: 60, date: "02 Dec", status: "Confirmed" },
  { id: "BK-1037", customer: "Nadia Islam", unit: "Tower · 6F", amount: "$92,000", paid: 15, date: "28 Nov", status: "Pending" },
  { id: "BK-1036", customer: "Habib Rahman", unit: "Lakeview · 1A", amount: "$110,000", paid: 10, date: "25 Nov", status: "Cancelled" },
];

export const DUES = [
  { customer: "Md. Alamgir", unit: "Tower · 3B", amount: "$6,200", due: "Today", state: "due" },
  { customer: "Nadia Islam", unit: "Tower · 6F", amount: "$4,800", due: "Tomorrow", state: "due" },
  { customer: "Shahin Alam", unit: "Heights · 2D", amount: "$3,900", due: "3 days overdue", state: "late" },
  { customer: "Rokeya Begum", unit: "Plots · P-47", amount: "$2,500", due: "5 days overdue", state: "late" },
  { customer: "Farzana Yasmin", unit: "Heights · 5C", amount: "$5,100", due: "In 4 days", state: "soon" },
];

export const EMPLOYEES = [
  { id: "E-001", name: "Rahim Uddin", role: "Managing Director", dept: "Management", salary: 6200, status: "Active", att: "Present" },
  { id: "E-002", name: "Nusrat Jahan", role: "Head of Sales", dept: "Sales", salary: 2400, status: "Active", att: "Present" },
  { id: "E-003", name: "Sumon Mia", role: "Sales Executive", dept: "Sales", salary: 1100, status: "Active", att: "Present" },
  { id: "E-004", name: "Imran Khan", role: "Sales Executive", dept: "Sales", salary: 1050, status: "Active", att: "Late" },
  { id: "E-005", name: "Tanvir Ahmed", role: "Accountant", dept: "Accounts", salary: 1700, status: "Active", att: "Present" },
  { id: "E-006", name: "Farhana Akter", role: "HR Manager", dept: "HR", salary: 1800, status: "Active", att: "Present" },
  { id: "E-007", name: "Eng. Mahbub Alam", role: "Site Engineer", dept: "Construction", salary: 2100, status: "Active", att: "Present" },
  { id: "E-008", name: "Eng. Shirin Sultana", role: "Architect", dept: "Construction", salary: 2300, status: "Active", att: "On leave" },
  { id: "E-009", name: "Jamal Hossain", role: "Site Supervisor", dept: "Construction", salary: 900, status: "Active", att: "Present" },
  { id: "E-010", name: "Rubel Sheikh", role: "Marketing Executive", dept: "Marketing", salary: 1000, status: "Active", att: "Absent" },
  { id: "E-011", name: "Moushumi Das", role: "Customer Support", dept: "Support", salary: 800, status: "Active", att: "Present" },
  { id: "E-012", name: "Kabir Hasan", role: "Driver", dept: "Operations", salary: 520, status: "Probation", att: "Present" },
];

export const DEPTS = [
  { label: "Construction", value: 14, color: "#e4002b" },
  { label: "Sales", value: 9, color: "#1d4ed8" },
  { label: "Accounts", value: 4, color: "#0f9d74" },
  { label: "Marketing", value: 4, color: "#f59e0b" },
  { label: "Others", value: 7, color: "#7c3aed" },
];

export const ATTENDANCE_WEEK = [
  { label: "Sun", present: 36, absent: 2 },
  { label: "Mon", present: 37, absent: 1 },
  { label: "Tue", present: 35, absent: 3 },
  { label: "Wed", present: 36, absent: 2 },
  { label: "Thu", present: 34, absent: 4 },
  { label: "Fri", present: 38, absent: 0 },
];

export const LEAVES = [
  { name: "Eng. Shirin Sultana", type: "Annual leave", days: "3 days", state: "Approved" },
  { name: "Rubel Sheikh", type: "Sick leave", days: "1 day", state: "Pending" },
  { name: "Moushumi Das", type: "Casual leave", days: "2 days", state: "Pending" },
  { name: "Jamal Hossain", type: "Annual leave", days: "5 days", state: "Pending" },
];

export const PAYROLL_MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const PAYROLL = [52, 53, 55, 55, 58, 61]; // $K

export const ACTIVITY = [
  { t: "10 min ago", text: "New booking BK-1042 confirmed for Penthouse 8A", c: "#0f9d74" },
  { t: "42 min ago", text: "Installment $6,200 received from Md. Alamgir", c: "#1d4ed8" },
  { t: "2 hrs ago", text: "Lead Kamal Hossain moved to Site visit", c: "#f59e0b" },
  { t: "Yesterday", text: "Payroll for December prepared for approval", c: "#7c3aed" },
  { t: "Yesterday", text: "Golden Heights progress updated to 92%", c: "#e4002b" },
];

export const TASKS = [
  { text: "Site visit · Anwar Karim · 11:00 AM", done: false },
  { text: "Follow up: Jahid Hasan (negotiation)", done: false },
  { text: "Send installment reminders (12 customers)", done: true },
  { text: "Approve December payroll", done: false },
  { text: "Review handover checklist · Golden Heights", done: false },
];

export const REPORTS = {
  sales: [
    { name: "Monthly sales report", desc: "Units sold, revenue and average price by month.", tag: "Sales" },
    { name: "Lead conversion report", desc: "Funnel from new lead to booking, by source and agent.", tag: "Sales" },
    { name: "Unit availability report", desc: "Available, booked, held and sold units by project.", tag: "Inventory" },
    { name: "Agent performance", desc: "Bookings, visits and conversion per sales agent.", tag: "Sales" },
  ],
  finance: [
    { name: "Collection report", desc: "Daily and monthly installment collections.", tag: "Finance" },
    { name: "Outstanding & overdue", desc: "Customer-wise dues with ageing buckets.", tag: "Finance" },
    { name: "Income vs expense", desc: "Project-wise profit and cost breakdown.", tag: "Finance" },
    { name: "Payroll summary", desc: "Salary, allowances and deductions by department.", tag: "Payroll" },
  ],
  hr: [
    { name: "Attendance report", desc: "Present, late, absent and leave by employee.", tag: "HR" },
    { name: "Leave balance", desc: "Leave taken and remaining for each employee.", tag: "HR" },
    { name: "Headcount & turnover", desc: "Employees by department, joiners and leavers.", tag: "HR" },
    { name: "Salary register", desc: "Monthly salary sheet for all employees.", tag: "Payroll" },
  ],
};

export const CUSTOMERS = [
  { name: "Dr. Sabbir Ahmed", phone: "01711-000111", unit: "Tower · 8A", type: "Buyer", value: "$280,000", since: "Dec 2026" },
  { name: "Farzana Yasmin", phone: "01822-000222", unit: "Heights · 5C", type: "Buyer", value: "$88,000", since: "Dec 2026" },
  { name: "Md. Alamgir", phone: "01911-000333", unit: "Tower · 3B", type: "Buyer", value: "$92,000", since: "Aug 2026" },
  { name: "Nadia Islam", phone: "01611-000444", unit: "Tower · 6F", type: "Buyer", value: "$110,000", since: "Jun 2026" },
  { name: "Rafiq Islam", phone: "01511-000555", unit: "Plot · Purbachal 12", type: "Landowner", value: "$60,000", since: "Mar 2026" },
  { name: "Anwar Karim", phone: "01755-000666", unit: "Villa · Banani", type: "Investor", value: "$210,000", since: "Jan 2026" },
];
export const VISITS = [
  { when: "Today · 11:00 AM", name: "Anwar Karim", project: "Golden Tower", agent: "Sumon", state: "Pending" },
  { when: "Today · 3:30 PM", name: "Jahid Hasan", project: "Golden Heights", agent: "Nusrat", state: "Confirmed" },
  { when: "Tomorrow · 10:00 AM", name: "Sharmin Sultana", project: "Green Valley Plots", agent: "Sumon", state: "Confirmed" },
  { when: "Yesterday", name: "Kamal Hossain", project: "Golden Tower", agent: "Nusrat", state: "Completed" },
];
export const EXPENSES = [
  { date: "20 Dec", head: "Construction material", vendor: "Bashundhara Cement", amount: "$42,000", state: "Paid" },
  { date: "18 Dec", head: "Facebook marketing", vendor: "Meta Ads", amount: "$3,200", state: "Paid" },
  { date: "15 Dec", head: "Office rent", vendor: "Uttara Office", amount: "$1,800", state: "Paid" },
  { date: "12 Dec", head: "Steel & rod", vendor: "BSRM", amount: "$28,500", state: "Pending" },
  { date: "10 Dec", head: "Legal & registration", vendor: "Law Chamber", amount: "$2,400", state: "Pending" },
];
export const CONTRACTORS = [
  { name: "Rahman Builders", work: "Structure & civil", project: "Golden Tower", contract: "$420,000", paid: 62, state: "Active" },
  { name: "Alam Electric", work: "Electrical", project: "Golden Heights", contract: "$58,000", paid: 80, state: "Active" },
  { name: "Aqua Plumbing", work: "Plumbing", project: "Golden Heights", contract: "$34,000", paid: 100, state: "Completed" },
  { name: "Elite Interiors", work: "Interior finishing", project: "Lakeview", contract: "$96,000", paid: 15, state: "Pending" },
];
export const ATT_TODAY = [
  { name: "Nusrat Jahan", in: "09:02", out: "—", state: "Present" },
  { name: "Sumon Mia", in: "09:41", out: "—", state: "Late" },
  { name: "Rubel Sheikh", in: "—", out: "—", state: "On leave" },
  { name: "Tanvir Ahmed", in: "08:55", out: "—", state: "Present" },
  { name: "Farhana Akter", in: "09:10", out: "—", state: "Present" },
  { name: "Imran Hossain", in: "—", out: "—", state: "Absent" },
];
export const DOCS = [
  { name: "Booking agreement template", type: "Contract", date: "Dec 2026" },
  { name: "Golden Tower · floor plans", type: "Plan", date: "Nov 2026" },
  { name: "RAJUK approval · Golden Heights", type: "Legal", date: "Jun 2026" },
  { name: "Land deed · Purbachal plots", type: "Legal", date: "Mar 2026" },
  { name: "Payment receipt format", type: "Finance", date: "Jan 2026" },
  { name: "Employee handbook", type: "HR", date: "Feb 2026" },
];

export const IMPORT_MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const IMPORT_VALUE = [38, 52, 44, 61, 70, 82]; // $K
export const IMPORT_ORIGINS = [
  { label: "China", value: 46, color: "#e4002b" }, { label: "India", value: 22, color: "#f59e0b" },
  { label: "Thailand", value: 14, color: "#1d4ed8" }, { label: "Italy", value: 10, color: "#0f9d74" }, { label: "Other", value: 8, color: "#7c3aed" },
];
export const IMPORT_STAGES = ["Ordered", "In transit", "At port", "Customs", "Delivered"];
export const SHIPMENTS = [
  { id: "SH-2201", item: "Floor tiles (40ft x2)", supplier: "Foshan Ceramics", origin: "China", value: "$38,400", eta: "02 Jan", stage: 1 },
  { id: "SH-2200", item: "Passenger lifts (4 units)", supplier: "Orient Lift Co.", origin: "China", value: "$96,000", eta: "15 Jan", stage: 0 },
  { id: "SH-2199", item: "Sanitary ware", supplier: "Morbi Exports", origin: "India", value: "$22,300", eta: "28 Dec", stage: 2 },
  { id: "SH-2198", item: "Marble slabs", supplier: "Carrara Stone", origin: "Italy", value: "$41,700", eta: "26 Dec", stage: 3 },
  { id: "SH-2197", item: "Electrical cables", supplier: "Siam Wire", origin: "Thailand", value: "$18,900", eta: "20 Dec", stage: 4 },
  { id: "SH-2196", item: "Door hardware", supplier: "Foshan Ceramics", origin: "China", value: "$9,600", eta: "18 Dec", stage: 4 },
];
export const SUPPLIERS = [{ name: "Foshan Ceramics", value: 5 }, { name: "Orient Lift", value: 3 }, { name: "Morbi Exports", value: 3 }, { name: "Siam Wire", value: 2 }];
export const IMPORT_PLANNED = [
  ["LC & bank guarantee tracking", "এলসি ও ব্যাংক গ্যারান্টি ট্র্যাকিং"],
  ["Customs duty & landed-cost calculator", "কাস্টমস শুল্ক ও ল্যান্ডেড কস্ট ক্যালকুলেটর"],
  ["Supplier rating & price comparison", "সরবরাহকারী রেটিং ও দামের তুলনা"],
  ["Shipping document vault (B/L, invoice)", "শিপিং ডকুমেন্ট ভল্ট (বি/এল, ইনভয়েস)"],
  ["Auto-link imports to project stock", "আমদানি পণ্য প্রকল্পের স্টকে স্বয়ংক্রিয় যুক্ত"],
];
