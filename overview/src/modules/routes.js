import React from 'react';

import Home from './home';
import Overview from './overview';
import Playground from './playground';
import Button from './button';
import DropDown from './dropDown';
import Calendar from './calendar';
import CalendarGroup from './calendar_group';
import Input from './input';
import Select from './select';
import TimePicker from './timePicker';

import DatePicker from './datePicker';
import DateTimePicker from './dateTimePicker';
import DateRangePicker from './dateRangePicker';
import Todo from './todo';
import Child from './childs';
import First from './childs/first';
import Second from './childs/second';
import Form from './form';
import Table from './table';
import Pagination from './pagination';
import ActiveTab from './activeTab';
import Checkbox from './checkbox';
import CheckboxGroup from './checkbox_group';
import Radiobox from './radiobox';
import Popup from './popup';
import Tooltip from './tooltip';
import Message from './message';

import Tree from './tree';
import Tabs from './tabs';

import Dialog from './dialog';
import Drawer from './drawer';
import TransferBox from './transferBox';

export const rootRouters = [
    // {
    //     path: '/playground',
    //     component: Playground,
    //     title: 'Playground'
    //     // routes: [],
    // },
    {
        path: '/overview',
        component: Overview,
        title: '组件总览'
        // routes: [],
    },
];

export const categories = [
    {
        id: 'form',
        title: "表单"
    },
    {
        id: 'interactive',
        title: '交互'
    },
    {
        id: 'dataMatrix',
        title: '多维数据描述'
    }
]

export const componentRoutes = [
    {
        path: '/button',
        component: Button,
        title: '按钮',
        categoryId: 'form'
    },
    {
        path: '/dropDown',
        component: DropDown,
        title: '下拉弹框',
        routes: [],
        categoryId: 'interactive'
    },
    {
        path: '/calendar',
        component: Calendar,
        title: '日历',
        categoryId: 'dataMatrix'
    },
    {
        path: '/calendar_group',
        component: CalendarGroup,
        title: '日历组合',
        categoryId: 'dataMatrix'
    },
    {
        path: '/input',
        component: Input,
        title: '输入框',
        categoryId: 'form'
    },
    {
        path: '/Checkbox',
        component: Checkbox,
        title: 'Checkbox',
        routes: [],
        categoryId: 'form'
    },
    {
        path: '/checkbox_group',
        component: CheckboxGroup,
        title: 'Checkbox集合',
        routes: [],
        categoryId: 'form'
    },
    {
        path: '/radiobox',
        component: Radiobox,
        title: 'Radiobox',
        routes: [],
        categoryId: 'form'
    },
    {
        path: '/date-picker',
        component: DatePicker,
        title: '日期选择',
        routes: [],
        categoryId: 'form'
    },
    {
        path: '/date-range-picker',
        component: DateRangePicker,
        title: '日期范围选择',
        routes: [],
        categoryId: 'form'
    },
    {
        path: '/datetime-picker',
        component: DateTimePicker,
        title: '日期时间选择',
        routes: [],
        categoryId: 'form'
    },
    {
        path: '/timePicker',
        component: TimePicker,
        title:'时刻选择',
        routes: [],
        categoryId: 'form'
    },
    {
        path: '/select',
        component: Select,
        title: '下拉选择',
        routes: [],
        categoryId: 'form'
    },
    {
        path: '/transferBox',
        component: TransferBox,
        title: '穿梭框',
        categoryId: 'form'
    },
    {
        path: '/form',
        component: Form,
        title: '表单',
        categoryId: 'form'
    },
    {
        path: '/table',
        component: Table,
        title: '表格',
        categoryId: 'dataMatrix'
    },
    {
        path: '/pagination',
        component: Pagination,
        title: '分页',
        categoryId: 'interactive'
    },
    {
        path: '/active-tab',
        component: ActiveTab,
        title: '动态选项卡',
        categoryId: 'interactive'
    },
    {
        path: '/tabs',
        component: Tabs,
        title: '选项卡',
        categoryId: 'interactive'
    },
    {
        path: '/tree',
        component: Tree,
        title: '树',
        categoryId: 'dataMatrix'
    },
    {
        path: '/popup',
        component: Popup,
        title: '气泡',
        categoryId: 'interactive'
    },
    {
        path: '/tooltip',
        component: Tooltip,
        title: '悬浮提示',
        categoryId: 'interactive'
    },
    {
        path: '/dialog',
        component: Dialog,
        title: '对话框',
        categoryId: 'interactive'
    },
    {
        path: '/drawer',
        component: Drawer,
        title: '抽屉',
        categoryId: 'interactive'
    },
    {
        path: '/message',
        component: Message,
        title: '消息通知',
        categoryId: 'interactive'
    },
    {
        path: '/todo',
        component: Todo,
        title: 'TODO'
    },
    // {
    //     path: '/checkbox',
    //     component: Checkbox,
    //     title:'Checkbox',
    // },
    // {
    //   path: '/Home',
    //   component: Home,
    //   title:'数据录入',
    //   sort:true,
    // },

    // {
    //     path: '/Select',
    //     component: Select,
    //     title:'Select',
    //     routes: [],
    // },
    // {
    //   path: '/',
    //   component:Home,
    //   title:'布局',
    //   sort:true,
    //   routes: [],
    // },
    // {
    //     path: '/Child',
    //     component: Child,
    //     title:'Child',
    //     routes: [ {
    //             path: '/Child/first',
    //             component: First,
    //             title:'ChildFirst',
    //             routes: []
    //         },
    //         {
    //             path: '/Child/second',
    //             component: Second,
    //             title:'childsecond',
    //             routes: []
    //         }
    //     ],
    // },
    {
        path: '/',
        component: Home,
        title: 'HOME',
        abstruct: true
        // routes: [],
    }
];

const routes = [{
    path: '/playground',
    component: Playground,
    title: 'Playground'
    // routes: [],
}].concat(rootRouters).concat(componentRoutes);

export default routes;
