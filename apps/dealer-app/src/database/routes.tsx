import { createRoute, createRootRoute } from '@tanstack/react-router'


// Layouts
import RootLayout from '../layouts/RootLayout'

// Pages
import DashboardPage from '../pages/dashboard'
import AppointmentsPage from '../pages/appointments'
import AppointmentDetailPage from '../pages/appointments/[id]'
import ConversationsPage from '../pages/conversations'
import ConversationDetailPage from '../pages/conversations/[id]'
import SchedulePage from '../pages/schedule'
import AnalyticsPage from '../pages/analytics'
import SettingsPage from '../pages/settings'
import BrandingPage from '../pages/branding'
import LoginPage from '../pages/auth/login'
import NotFoundPage from '../pages/404'

const rootRoute = createRootRoute({
    component: RootLayout,
    notFoundComponent: NotFoundPage,
})

const dashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/dashboard',
    component: DashboardPage,
})

const appointmentsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/appointments',
    component: AppointmentsPage,
})

const appointmentDetailRoute = createRoute({
    getParentRoute: () => appointmentsRoute,
    path: '$id',
    component: AppointmentDetailPage,
})

const conversationsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/conversations',
    component: ConversationsPage,
})

const conversationDetailRoute = createRoute({
    getParentRoute: () => conversationsRoute,
    path: '$id',
    component: ConversationDetailPage,
})

const scheduleRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/schedule',
    component: SchedulePage,
})

const analyticsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/analytics',
    component: AnalyticsPage,
})

const settingsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/settings',
    component: SettingsPage,
})

const brandingRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/branding',
    component: BrandingPage,
})

const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/login',
    component: LoginPage,
})

export const routeTree = rootRoute.addChildren([
    dashboardRoute,
    appointmentsRoute.addChildren([appointmentDetailRoute]),
    conversationsRoute.addChildren([conversationDetailRoute]),
    scheduleRoute,
    analyticsRoute,
    settingsRoute,
    brandingRoute,
    loginRoute,
])
