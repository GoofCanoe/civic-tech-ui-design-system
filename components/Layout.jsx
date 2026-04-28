
        import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Input, Button, Switch, Avatar, Badge, Tooltip, Card, CardBody } from "@heroui/react";
import {
  HomeIcon,
  AdjustmentsHorizontalIcon,
  ChatBubbleLeftIcon,
  MapIcon,
  Cog6ToothIcon,
  BookmarkIcon,
  CalendarIcon,
  UserIcon,
  BellIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  CheckIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isLight, setIsLight] = useState(false);
  const [notificationsCount] = useState(3);

  const navItems = useMemo(() => [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/policy-analysis", label: "Policy Analysis", icon: AdjustmentsHorizontalIcon },
  { to: "/feedback-resolution", label: "Feedback-to-Resolution", icon: CheckIcon },
  { to: "/citizen-feedback", label: "Citizen Feedback", icon: ChatBubbleLeftIcon },
  { to: "/trend-mapping", label: "Trend & Mapping", icon: MapIcon },
  { to: "/governance-legal", label: "Governance & Legal", icon: Cog6ToothIcon },
  { to: "/financial-model", label: "Financial Model", icon: BookmarkIcon },
  { to: "/measurement-evaluation", label: "Measurement & Evaluation", icon: CalendarIcon },
  { to: "/technical-management", label: "Technical Management", icon: AdjustmentsHorizontalIcon },
  { to: "/internal-citizen-feedback-management", label: "ICFM", icon: UserIcon },
  ], []);

  const toggleTheme = (next) => {
  setIsLight(next);
  };

  useEffect(() => {
  const root = document.documentElement;
  if (isLight) {
  root.setAttribute('data-theme', 'light');
  } else {
  root.removeAttribute('data-theme');
  }
  }, [isLight]);
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex w-64 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]">
    <div className="p-4 border-b border-[var(--color-border)]">
    <div className="flex items-center gap-3">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] shadow-primary" />
    <h1 className="text-sm font-semibold text-[var(--color-text)]">Policy Alignment Engine (PAE)</h1>
    </div>
    </div>
    <nav className="px-3 py-3 flex-1 overflow-y-auto">
    <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] shadow-none">
    <CardBody className="gap-1">
    {navItems.map((item) => (
    <NavLink key={item.to} to={item.to} className={({isActive}) => `flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-200 hover:bg-[var(--color-surface)] ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`}>
    <item.icon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">{item.label}</span>
    </NavLink>
    ))}
    </CardBody>
    </Card>
    <div className="mt-4 px-1">
    <Tooltip content={<span className="text-xs text-[var(--color-text)]">Use in-page tabs for secondary navigation</span>}>
    <p className="text-xs text-[var(--color-text)]/70">Tip: Tabs help switch sub-modules</p>
    </Tooltip>
    </div>
    </nav>
    </aside>

    {/* Main column */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header bar */}
    <Navbar maxWidth="xl" className="bg-[var(--color-background)] border-b border-[var(--color-border)]">
    <NavbarContent justify="start" className="gap-2">
    <NavbarItem className="flex-1 max-w-xl">
    <Input
    value={search}
    onValueChange={setSearch}
    placeholder="Search policies, runs, owners..."
    variant="bordered"
    radius="lg"
    classNames={{
    inputWrapper: "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] input-focus-primary",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    }}
    startContent={<MagnifyingGlassIcon className="w-5 h-5 text-[var(--color-text)]" />}
    />
    </NavbarItem>
    </NavbarContent>

    <NavbarContent justify="end" className="items-center gap-2">
    <NavbarItem>
    <Switch isSelected={isLight} onValueChange={toggleTheme} size="sm" color="secondary" className="text-[var(--color-text)]">
    <span className="text-[var(--color-text)] text-sm">{isLight ? "Light" : "Dark"}</span>
    </Switch>
    </NavbarItem>

    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly variant="light" radius="lg" className="text-[var(--color-text)]">
    <span className="relative">
    <BellIcon className="w-6 h-6 text-[var(--color-text)]" />
    <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[var(--color-accent)] text-[10px] leading-4 text-[var(--color-background)] text-center">{notificationsCount}</span>
    </span>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]" }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">New analysis run completed</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">2 feedback items escalated</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">Ledger export ready</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>

    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" radius="lg" className="text-[var(--color-text)] px-2">
    <div className="flex items-center gap-2">
    <Avatar name="PA" size="sm" className="bg-[var(--color-primary)] text-[var(--color-text)]" />
    <ChevronDownIcon className="w-4 h-4 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" color="danger" className="text-[var(--color-text)]">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    </NavbarContent>
    </Navbar>

    {/* Main content */}
    <main className="flex-1 min-w-0">
    {children}
    </main>
    </div>
    </div>
        );
        }
