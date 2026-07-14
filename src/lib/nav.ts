export interface NavChild {
  label: string;
  href: string;
}
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  children?: NavChild[];
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "/dashboard.png" },
  { label: "Task", href: "/tasks", icon: "/task.png" },
  {
    label: "E-Commerce",
    href: "/ecommerce/products",
    icon: "/ecommerce.png",
    children: [
      { label: "Products", href: "/ecommerce/products" },
      { label: "Orders", href: "/ecommerce/orders" },
      { label: "Customers", href: "/ecommerce/customers" },
    ],
  },
  { label: "Calendar", href: "/calendar", icon: "/calendar.png" },
  { label: "Mail", href: "/mail/inbox", icon: "/mail.png" },
  { label: "Chat", href: "/chat", icon: "/chat.png" },
  { label: "Projects", href: "/projects", icon: "/projects.png" },
  { label: "File Manager", href: "/file-manager", icon: "/filemanager.png" },
  { label: "Notes", href: "/notes", icon: "/notes.png" },
  { label: "Contacts", href: "/contacts", icon: "/contact.png" },
];