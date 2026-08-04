import React from 'react';
import { Link, Redirect } from 'react-router-dom';

import { componentCatalog, componentCategories } from '../data/componentCatalog';
import Home from './home';
import Overview from './overview';

const Button = React.lazy(() => import('./button'));
const DropDown = React.lazy(() => import('./dropDown'));
const Calendar = React.lazy(() => import('./calendar'));
const CalendarGroup = React.lazy(() => import('./calendar_group'));
const Input = React.lazy(() => import('./input'));
const Select = React.lazy(() => import('./select'));
const TimePicker = React.lazy(() => import('./timePicker'));
const DatePicker = React.lazy(() => import('./datePicker'));
const DateTimePicker = React.lazy(() => import('./dateTimePicker'));
const DateRangePicker = React.lazy(() => import('./dateRangePicker'));
const Form = React.lazy(() => import('./form'));
const Table = React.lazy(() => import('./table'));
const Pagination = React.lazy(() => import('./pagination'));
const ActiveTabs = React.lazy(() => import('./activeTab'));
const Checkbox = React.lazy(() => import('./checkbox'));
const CheckboxGroup = React.lazy(() => import('./checkbox_group'));
const Radiobox = React.lazy(() => import('./radiobox'));
const Popup = React.lazy(() => import('./popup'));
const Tooltip = React.lazy(() => import('./tooltip'));
const Message = React.lazy(() => import('./message'));
const Tree = React.lazy(() => import('./tree'));
const Tabs = React.lazy(() => import('./tabs'));
const Dialog = React.lazy(() => import('./dialog'));
const Drawer = React.lazy(() => import('./drawer'));
const TransferBox = React.lazy(() => import('./transferBox'));
const LimitAsync = React.lazy(() => import('./limitAsync'));

const loadAdditionalPage = exportName => React.lazy(() =>
    import('./additional').then(module => ({ default: module[exportName] }))
);

const AccordionPage = loadAdditionalPage('AccordionPage');
const EmptyPage = loadAdditionalPage('EmptyPage');
const HighlightTextPage = loadAdditionalPage('HighlightTextPage');
const LoadingDimmerPage = loadAdditionalPage('LoadingDimmerPage');
const ModalPage = loadAdditionalPage('ModalPage');
const NavPage = loadAdditionalPage('NavPage');
const PiecePage = loadAdditionalPage('PiecePage');
const StepsPage = loadAdditionalPage('StepsPage');
const ThemePage = loadAdditionalPage('ThemePage');
const TimerPage = loadAdditionalPage('TimerPage');
const TranslatePage = loadAdditionalPage('TranslatePage');
const UploadPage = loadAdditionalPage('UploadPage');
const WaterMarkPage = loadAdditionalPage('WaterMarkPage');

const componentPageMap = {
    button: Button,
    accordion: AccordionPage,
    input: Input,
    checkbox: Checkbox,
    'checkbox-group': CheckboxGroup,
    radiobox: Radiobox,
    select: Select,
    form: Form,
    upload: UploadPage,
    'date-picker': DatePicker,
    'date-range-picker': DateRangePicker,
    'datetime-picker': DateTimePicker,
    'time-picker': TimePicker,
    'transfer-box': TransferBox,
    calendar: Calendar,
    'calendar-group': CalendarGroup,
    timer: TimerPage,
    table: Table,
    tree: Tree,
    empty: EmptyPage,
    piece: PiecePage,
    nav: NavPage,
    tabs: Tabs,
    'active-tabs': ActiveTabs,
    steps: StepsPage,
    pagination: Pagination,
    dropdown: DropDown,
    popup: Popup,
    tooltip: Tooltip,
    dialog: Dialog,
    drawer: Drawer,
    message: Message,
    modal: ModalPage,
    'loading-dimmer': LoadingDimmerPage,
    'water-mark': WaterMarkPage,
    'highlight-text': HighlightTextPage,
    'translate-wrapper': TranslatePage,
    'limit-async': LimitAsync,
    theme: ThemePage
};

const legacyAliases = {
    '/home': '/',
    '/dropDown': '/dropdown',
    '/dropdown_v2': '/dropdown',
    '/calendar_group': '/calendar-group',
    '/Checkbox': '/checkbox',
    '/checkbox_group': '/checkbox-group',
    '/timePicker': '/time-picker',
    '/transferBox': '/transfer-box',
    '/active-tab': '/active-tabs'
};

const createRedirect = target => function LegacyRouteRedirect() {
    return <Redirect to={target} />;
};

function NotFound() {
    return (
        <div className="docs-page docs-not-found">
            <p className="docs-kicker">404 / NOT FOUND</p>
            <h1 className="docs-page-title">没有找到这个页面</h1>
            <p className="docs-page-lead">链接可能已经更新。你可以返回组件总览继续浏览全部文档。</p>
            <Link className="docs-primary-link" to="/overview">查看组件总览</Link>
        </div>
    );
}

export const categories = componentCategories;

export const rootRouters = [
    {
        path: '/overview',
        exact: true,
        component: Overview,
        title: '组件总览'
    }
];

export const componentRoutes = componentCatalog.map(component => ({
    ...component,
    exact: true,
    component: componentPageMap[component.id]
}));

const aliasRoutes = Object.keys(legacyAliases).map(path => ({
    path,
    exact: true,
    component: createRedirect(legacyAliases[path])
}));

const routes = [
    {
        path: '/',
        exact: true,
        component: Home,
        title: '开始使用'
    },
    ...rootRouters,
    ...componentRoutes,
    ...aliasRoutes,
    {
        component: NotFound
    }
];

export default routes;
