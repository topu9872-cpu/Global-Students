
import { StatMetric } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/MainDashbord";

import {
    Award,
    BookOpen,
    Clock,
    Library,
    School,
    Users,
    ClipboardList,
    FileCheck,
    ClipboardCheck,
    Building2,
    ChartNoAxesCombined,
    ShieldCheck,
    UserCheck,
    CreditCard,
} from "lucide-react";

// Replace this with your authenticated user role
const user = {
    role:"student",
};

const accentColor = "bg-(--accent-soft) text-(--accent-color)";

export const stats: StatMetric[] =
    user.role === "student"
        ? [
            {
                id: "classes",
                label: "My Classes",
                value: "12",
                trend: "↑ +2 this month",
                trendPositive: true,
                icon: School,
                href: "/my-classes",
                accentColor,
            },
            {
                id: "hours",
                label: "Learning Hours",
                value: "48.5h",
                trend: "↑ +12%",
                trendPositive: true,
                icon: Clock,
                href: "/learning-hours",
                accentColor,
            },
            {
                id: "plan",
                label: "Learning Plan",
                value: "12",
                trend: "↑ +3 this week",
                trendPositive: true,
                icon: BookOpen,
                href: "/learning-plan",
                accentColor,
            },
            {
                id: "certificates",
                label: "Certificates",
                value: "3",
                trend: "↑ +1",
                trendPositive: true,
                icon: Award,
                href: "/certificates",
                accentColor,
            },
            
            {
                id: "library",
                label: "Library",
                value: "1.8K",
                trend: "↑ +12%",
                trendPositive: true,
                icon: Library,
                href: "/library",
                accentColor,
            },
        ]

        : user.role === "teacher"
            ? [
                {
                    id: "classes",
                    label: "My Classes",
                    value: "12",
                    trend: "↑ +2 this month",
                    trendPositive: true,
                    icon: School,
                    href: "/teacher/classes",
                    accentColor,
                },
                {
                    id: "students",
                    label: "My Students",
                    value: "248",
                    trend: "↑ +18 this month",
                    trendPositive: true,
                    icon: Users,
                    href: "/teacher/students",
                    accentColor,
                },
                {
                    id: "assignments",
                    label: "Assignments",
                    value: "36",
                    trend: "↑ +5 this week",
                    trendPositive: true,
                    icon: ClipboardList,
                    href: "/teacher/assignments",
                    accentColor,
                },
                {
                    id: "submissions",
                    label: "Reviews",
                    value: "18",
                    trend: "12 awaiting review",
                    trendPositive: false,
                    icon: FileCheck,
                    href: "/teacher/submissions",
                    accentColor,
                },
                {
                    id: "attendance",
                    label: "Attendance",
                    value: "94.5%",
                    trend: "↑ +2.5% this month",
                    trendPositive: true,
                    icon: ClipboardCheck,
                    href: "/teacher/attendance",
                    accentColor,
                },
                {
                    id: "materials",
                    label: "Learning Materials",
                    value: "42",
                    trend: "↑ +6 this month",
                    trendPositive: true,
                    icon: BookOpen,
                    href: "/teacher/materials",
                    accentColor,
                },
                {
                    id: "institutions",
                    label: "Institutions",
                    value: "2",
                    trend: "2 active memberships",
                    trendPositive: true,
                    icon: Building2,
                    href: "/teacher/institutions",
                    accentColor,
                },
                {
                    id: "analytics",
                    label: "Teaching Analytics",
                    value: "86%",
                    trend: "↑ +4% this month",
                    trendPositive: true,
                    icon: ChartNoAxesCombined,
                    href: "/teacher/analytics",
                    accentColor,
                },
            ]

            : user.role === "institution"
                ? [
                    {
                        id: "analytics",
                        label: "Analytics & Reports",
                        value: "86%",
                        trend: "↑ +4% this month",
                        trendPositive: true,
                        icon: ChartNoAxesCombined,
                        href: "/institution/analytics",
                        accentColor,
                    },
                    {
                        id: "students",
                        label: "Students",
                        value: "1,248",
                        trend: "↑ +48 this month",
                        trendPositive: true,
                        icon: School,
                        href: "/institution/students",
                        accentColor,
                    },
                    {
                        id: "teachers",
                        label: "Teachers",
                        value: "86",
                        trend: "↑ +6 this month",
                        trendPositive: true,
                        icon: Users,
                        href: "/institution/teachers",
                        accentColor,
                    },
                    {
                        id: "roles",
                        label: "Roles & Permissions",
                        value: "8",
                        trend: "8 configured roles",
                        trendPositive: true,
                        icon: ShieldCheck,
                        href: "/institution/roles",
                        accentColor,
                    },
                    {
                        id: "approvals",
                        label: "Teacher Approvals",
                        value: "12",
                        trend: "12 pending requests",
                        trendPositive: false,
                        icon: UserCheck,
                        href: "/institution/teacher-approvals",
                        accentColor,
                    },
                    {
                        id: "subscription",
                        label: "Subscription & Billing",
                        value: "Active",
                        trend: "Current subscription",
                        trendPositive: true,
                        icon: CreditCard,
                        href: "/institution/subscription",
                        accentColor,
                    }
                ]

                : [];
