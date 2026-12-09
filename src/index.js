// import 'antd/dist/antd.less';
import './assets/theme/default/index.scss';
// import './assets/index.scss';

import Accordion from './components/accordion';
// import DropDown from './components/dropdown';
import DropDown, { $ccDropDown } from './components/dropdown/index_v2';
import DropDownV2 from './components/dropdown/index_v2';
import Nav from './components/nav';
import Calendar from './components/calendar';
import RangeCalendar from './components/calendar/index.range';
import CalendarGroup from './components/calendar/index.group';
import DatePicker from './components/date-picker';
import DateRangePicker from './components/date-range-picker';
import Timer from './components/timer';
import TimePicker from './components/time-picker';
import DateTimePicker from './components/datetime-picker';
import Tree, { TreeComponentMaker, DraggableTree, CheckableTree } from './components/tree';
import TreeNode, { DraggableNode } from './components/tree/node';
import TreeService from './components/tree/service';
import TreeDraggableService from './components/tree/service.draggable';

// import Radiobox, { RadioboxGroup } from './components/form/radiobox';
// import { RadioboxGroup } from './components/form/radiobox';
import Radiobox, { RadioboxGroup } from './components/form/radiobox/radiobox';

import Checkbox from './components/form/checkbox/checkbox';
import CheckboxGroup from './components/form/checkbox/checkbox-group';
import CheckboxGenerator from './components/form/checkbox/Generator';

import Input from './components/form/input';
import SearchInput from './components/form/input/searchInput';
import NumberInput from './components/form/input/numberInput';
import Textarea from './components/form/input/textarea';
import Form from './components/form';

import Select from './components/select/super-select';
import SuperSelect from './components/select/super-select';

import Button from './components/button';
import Pagination from './components/pagination';
import Tabs from './components/tabs';
import ActiveTabs from './components/active-tabs';
import Steps from './components/steps';
import Drawer from './components/drawer';

import Popup from './components/popup';
import Tooltip, { $ccTooltip } from './components/tooltip';

import Empty from './components/empty';

import Dialog, { useDialog, useConfirmDialog } from './components/dialog/index_v3';
import Upload from './components/upload';

import Table from './components/table/selection';
import LoadingDimmer from './components/loadingDimmer';

import Piece, { PieceList } from './components/piece';
import WaterMark from './components/water-mark';

import Modal from './components/modal';

import TransferBox from './components/transferBox';

import Message from './components/message';

import TranslateWrapper from './components/translate';
import HilightTextWrapper from './components/hilightTextWrapper';

import Utils from './utils';
import ObserverService from './core/observerService';
import ObserverComponent from './core/observerComponent';
import AnyMap from './core/anyMap';

import { ThemeRollerContainer, ThemeRollerWrapper } from './utils/themeRoller';

// import dynamicCSSGenerater from './core/dynamicCSSGenerater';

import './core/waterMark';
import trackVisit from './utils/trackVisit';

export {
    Accordion,
    ActiveTabs,
    Button,
    Calendar,
    RangeCalendar,
    CalendarGroup,
    Checkbox,
    CheckboxGenerator,
    CheckboxGroup,
    DatePicker,
    DateTimePicker,
    DateRangePicker,
    Dialog,
    useDialog,
    useConfirmDialog,
    DraggableNode,
    DraggableTree,
    Drawer,
    DropDown, $ccDropDown,
    DropDownV2,
    Form,
    Input,
    LoadingDimmer,
    Nav,
    ObserverComponent,
    ObserverService,
    Pagination,
    Piece, PieceList,
    Popup,
    Radiobox,
    RadioboxGroup,
    Textarea,
    SearchInput,
    NumberInput,
    Select,
    SuperSelect,
    Steps,
    Table,
    Tabs,
    TimePicker,
    Timer,
    Tree,
    TreeComponentMaker,
    TreeDraggableService,
    TreeNode,
    TreeService,
    CheckableTree,
    Upload,
    Utils,
    WaterMark,
    Modal,
    Message,
    Tooltip, $ccTooltip,
    Empty,
    TransferBox,
    AnyMap,
    TranslateWrapper,
    HilightTextWrapper,
    ThemeRollerContainer, ThemeRollerWrapper,
    // dynamicCSSGenerater
    trackVisit
};

export default {
    Accordion,
    ActiveTabs,
    Button,
    Calendar,
    RangeCalendar,
    CalendarGroup,
    Checkbox,
    CheckboxGenerator,
    CheckboxGroup,
    DatePicker,
    DateTimePicker,
    DateRangePicker,
    Dialog,
    useDialog,
    useConfirmDialog,
    DraggableNode,
    DraggableTree,
    Drawer,
    DropDown, $ccDropDown,
    DropDownV2,
    Form,
    Input,
    LoadingDimmer,
    Nav,
    ObserverComponent,
    ObserverService,
    Pagination,
    Piece, PieceList,
    Popup,
    Radiobox,
    RadioboxGroup,
    Textarea,
    SearchInput,
    NumberInput,
    Select,
    SuperSelect,
    Steps,
    Table,
    Tabs,
    TimePicker,
    Timer,
    Tree,
    TreeComponentMaker,
    TreeDraggableService,
    TreeNode,
    TreeService,
    CheckableTree,
    Upload,
    Utils,
    WaterMark,
    Modal,
    Message,
    Tooltip, $ccTooltip,
    Empty,
    TransferBox,
    AnyMap,
    TranslateWrapper,
    HilightTextWrapper,
    ThemeRollerContainer, ThemeRollerWrapper,
    trackVisit
};
