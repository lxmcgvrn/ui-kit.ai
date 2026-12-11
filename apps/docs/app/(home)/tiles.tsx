import type { ReactNode } from 'react'

import AlertDefault from '@ui-kit.ai/examples/alert/default'
import AlertIntentError from '@ui-kit.ai/examples/alert/intent-error'
import AlertIntentSuccess from '@ui-kit.ai/examples/alert/intent-success'
import AlertIntentWarning from '@ui-kit.ai/examples/alert/intent-warning'
import AnimatedIconContainerCycle from '@ui-kit.ai/examples/animated-icon-container/cycle'
import AnimatedTextDefault from '@ui-kit.ai/examples/animated-text/default'
import AvatarDefault from '@ui-kit.ai/examples/avatar/default'
import AvatarSquare from '@ui-kit.ai/examples/avatar/square'
import AvatarWithImage from '@ui-kit.ai/examples/avatar/with-image'
import BreadcrumbsDefault from '@ui-kit.ai/examples/breadcrumbs/default'
import ButtonCopyDefault from '@ui-kit.ai/examples/button-copy/default'
import ButtonDefault from '@ui-kit.ai/examples/button/default'
import ButtonDestructive from '@ui-kit.ai/examples/button/destructive'
import ButtonDisabled from '@ui-kit.ai/examples/button/disabled'
import ButtonIcon from '@ui-kit.ai/examples/button/icon'
import CalendarDefault from '@ui-kit.ai/examples/calendar/default'
import CardDefault from '@ui-kit.ai/examples/card/default'
import ChatDefault from '@ui-kit.ai/examples/chat/default'
import CheckboxGroupDefault from '@ui-kit.ai/examples/checkbox-group/default'
import CheckboxDefault from '@ui-kit.ai/examples/checkbox/default'
import CheckboxIsInvalid from '@ui-kit.ai/examples/checkbox/is-invalid'
import CodeBlockDiff from '@ui-kit.ai/examples/code-block/diff'
import CodeInlineDefault from '@ui-kit.ai/examples/code-inline/default'
import ColorAreaDefault from '@ui-kit.ai/examples/color-area/default'
import ColorChannelFieldsDefault from '@ui-kit.ai/examples/color-channel-fields/default'
import ColorFieldGroupWithPicker from '@ui-kit.ai/examples/color-field-group/with-picker'
import ColorFieldDefault from '@ui-kit.ai/examples/color-field/default'
import ColorPickerDefault from '@ui-kit.ai/examples/color-picker/default'
import ColorSliderDefault from '@ui-kit.ai/examples/color-slider/default'
import ColorSwatchPickerDefault from '@ui-kit.ai/examples/color-swatch-picker/default'
import ColorSwatchDefault from '@ui-kit.ai/examples/color-swatch/default'
import ColorWheelDefault from '@ui-kit.ai/examples/color-wheel/default'
import ComboBoxDefault from '@ui-kit.ai/examples/combo-box/default'
import DateFieldDefault from '@ui-kit.ai/examples/date-field/default'
import DatePickerDefault from '@ui-kit.ai/examples/date-picker/default'
import DateRangePickerDefault from '@ui-kit.ai/examples/date-range-picker/default'
import DescriptionDefault from '@ui-kit.ai/examples/description/default'
import DialogDefault from '@ui-kit.ai/examples/dialog/default'
import DisclosureDefault from '@ui-kit.ai/examples/disclosure/default'
import DrawerDefault from '@ui-kit.ai/examples/drawer/default'
import DropZoneDefault from '@ui-kit.ai/examples/drop-zone/default'
import EmptyStateDefault from '@ui-kit.ai/examples/empty-state/default'
import FadeTruncateDefault from '@ui-kit.ai/examples/fade-truncate/default'
import FieldButtonDefault from '@ui-kit.ai/examples/field-button/default'
import FieldErrorDefault from '@ui-kit.ai/examples/field-error/default'
import FieldGroupDefault from '@ui-kit.ai/examples/field-group/default'
import FileTriggerDefault from '@ui-kit.ai/examples/file-trigger/default'
import FilterMenuApplied from '@ui-kit.ai/examples/filter-menu/applied'
import FormDefault from '@ui-kit.ai/examples/form/default'
import GridListMultipleSelection from '@ui-kit.ai/examples/grid-list/multiple-selection'
import HeadingDefault from '@ui-kit.ai/examples/heading/default'
import InputDefault from '@ui-kit.ai/examples/input/default'
import InputInvalid from '@ui-kit.ai/examples/input/invalid'
import KbdKeyCombination from '@ui-kit.ai/examples/kbd/key-combination'
import LabelDefault from '@ui-kit.ai/examples/label/default'
import LinkCustomStyling from '@ui-kit.ai/examples/link/custom-styling'
import LinkDefault from '@ui-kit.ai/examples/link/default'
import LinkWithIcon from '@ui-kit.ai/examples/link/with-icon'
import ListBoxSections from '@ui-kit.ai/examples/list-box/sections'
import LoaderDefault from '@ui-kit.ai/examples/loader/default'
import MarkdownDefault from '@ui-kit.ai/examples/markdown/default'
import MeterThresholds from '@ui-kit.ai/examples/meter/thresholds'
import NavigationTreeDefault from '@ui-kit.ai/examples/navigation-tree/default'
import NumberFieldDefault from '@ui-kit.ai/examples/number-field/default'
import PaginationPages from '@ui-kit.ai/examples/pagination/pages'
import PopoverPlacement from '@ui-kit.ai/examples/popover/placement'
import ProgressBarDefault from '@ui-kit.ai/examples/progress-bar/default'
import ProgressBarIndeterminate from '@ui-kit.ai/examples/progress-bar/indeterminate'
import RadioGroupDefault from '@ui-kit.ai/examples/radio-group/default'
import RangeCalendarDefault from '@ui-kit.ai/examples/range-calendar/default'
import ScrollAreaDefault from '@ui-kit.ai/examples/scroll-area/default'
import SearchFieldDefault from '@ui-kit.ai/examples/search-field/default'
import SelectDefault from '@ui-kit.ai/examples/select/default'
import SeparatorDefault from '@ui-kit.ai/examples/separator/default'
import SkeletonDefault from '@ui-kit.ai/examples/skeleton/default'
import SliderDefault from '@ui-kit.ai/examples/slider/default'
import SwitchDefault from '@ui-kit.ai/examples/switch/default'
import SwitchIsInvalid from '@ui-kit.ai/examples/switch/is-invalid'
import TableReorder from '@ui-kit.ai/examples/table/reorder'
import TabsDefault from '@ui-kit.ai/examples/tabs/default'
import TagGroupRemovable from '@ui-kit.ai/examples/tag/group-removable'
import TagIntents from '@ui-kit.ai/examples/tag/intents'
import TagSizes from '@ui-kit.ai/examples/tag/sizes'
import TextAreaDefault from '@ui-kit.ai/examples/text-area/default'
import TextFieldDefault from '@ui-kit.ai/examples/text-field/default'
import TextFieldInvalid from '@ui-kit.ai/examples/text-field/invalid'
import TimeFieldDefault from '@ui-kit.ai/examples/time-field/default'
import ToggleButtonGroupDefault from '@ui-kit.ai/examples/toggle-button-group/default'
import ToggleButtonDefault from '@ui-kit.ai/examples/toggle-button/default'
import ToggleButtonIcon from '@ui-kit.ai/examples/toggle-button/icon'
import ToolbarDefault from '@ui-kit.ai/examples/toolbar/default'
import TooltipPlacement from '@ui-kit.ai/examples/tooltip/placement'
import TopNavDefault from '@ui-kit.ai/examples/top-nav/default'
import TreeMultipleSelection from '@ui-kit.ai/examples/tree/multiple-selection'

import { MenuDemo } from './menu-demo'

export interface Tile {
  /** The components on show, by folder name. The first names the tile. */
  components: [string, ...string[]]
  content: ReactNode
  /** Columns by rows. Defaults to `1x1`. */
  size?: '1x2' | '1x3' | '2x1' | '2x2' | '2x3'
}

/** The homepage's tiles. A component without one fails the build. */
export const TILES: Tile[] = [
  {
    components: ['button'],
    content: (
      <>
        <ButtonDefault />
        <ButtonDestructive />
        <ButtonDisabled />
        <ButtonIcon />
      </>
    ),
    size: '2x1',
  },
  { components: ['button-copy'], content: <ButtonCopyDefault /> },
  {
    components: ['toggle-button'],
    content: (
      <>
        <ToggleButtonDefault />
        <ToggleButtonIcon />
      </>
    ),
  },
  { components: ['toggle-button-group'], content: <ToggleButtonGroupDefault /> },
  { components: ['toolbar'], content: <ToolbarDefault /> },
  {
    components: ['link'],
    content: (
      <>
        <LinkDefault />
        <LinkWithIcon />
        <LinkCustomStyling />
      </>
    ),
  },
  { components: ['menu', 'autocomplete'], content: <MenuDemo />, size: '1x2' },
  {
    components: ['dialog'],
    content: (
      <div className='w-96 max-md:*:h-auto max-md:*:rounded-lg'>
        <DialogDefault />
      </div>
    ),
    size: '2x2',
  },
  { components: ['drawer'], content: <DrawerDefault /> },
  { components: ['popover'], content: <PopoverPlacement /> },
  { components: ['tooltip'], content: <TooltipPlacement /> },
  { components: ['filter-menu'], content: <FilterMenuApplied /> },
  { components: ['form'], content: <FormDefault />, size: '1x3' },
  {
    components: ['text-field', 'field-button-clear', 'field-button-copy', 'field-button-visibility'],
    content: (
      <>
        <TextFieldDefault />
        <TextFieldInvalid />
      </>
    ),
    size: '1x2',
  },
  {
    components: ['input'],
    content: (
      <>
        <InputDefault />
        <InputInvalid />
      </>
    ),
  },
  { components: ['text-area'], content: <TextAreaDefault /> },
  { components: ['search-field'], content: <SearchFieldDefault /> },
  { components: ['number-field'], content: <NumberFieldDefault /> },
  { components: ['select'], content: <SelectDefault /> },
  { components: ['combo-box'], content: <ComboBoxDefault /> },
  { components: ['field-group'], content: <FieldGroupDefault /> },
  { components: ['field-button'], content: <FieldButtonDefault /> },
  { components: ['field-error'], content: <FieldErrorDefault /> },
  { components: ['label'], content: <LabelDefault /> },
  { components: ['description'], content: <DescriptionDefault /> },
  {
    components: ['checkbox'],
    content: (
      <>
        <CheckboxDefault />
        <CheckboxIsInvalid />
      </>
    ),
  },
  { components: ['checkbox-group'], content: <CheckboxGroupDefault />, size: '1x2' },
  { components: ['radio-group'], content: <RadioGroupDefault />, size: '1x2' },
  {
    components: ['switch'],
    content: (
      <>
        <SwitchDefault />
        <SwitchIsInvalid />
      </>
    ),
  },
  { components: ['slider'], content: <SliderDefault /> },
  { components: ['calendar'], content: <CalendarDefault />, size: '1x2' },
  { components: ['range-calendar'], content: <RangeCalendarDefault />, size: '1x2' },
  { components: ['date-field'], content: <DateFieldDefault /> },
  { components: ['date-picker'], content: <DatePickerDefault /> },
  { components: ['date-range-picker'], content: <DateRangePickerDefault /> },
  { components: ['time-field'], content: <TimeFieldDefault /> },
  { components: ['color-picker'], content: <ColorPickerDefault />, size: '1x2' },
  { components: ['color-area'], content: <ColorAreaDefault />, size: '1x2' },
  { components: ['color-wheel'], content: <ColorWheelDefault />, size: '1x2' },
  { components: ['color-channel-fields'], content: <ColorChannelFieldsDefault />, size: '1x2' },
  { components: ['color-field'], content: <ColorFieldDefault /> },
  { components: ['color-field-group'], content: <ColorFieldGroupWithPicker /> },
  { components: ['color-slider'], content: <ColorSliderDefault /> },
  { components: ['color-swatch'], content: <ColorSwatchDefault /> },
  { components: ['color-swatch-picker'], content: <ColorSwatchPickerDefault /> },
  { components: ['table'], content: <TableReorder />, size: '2x2' },
  { components: ['list-box'], content: <ListBoxSections />, size: '1x2' },
  { components: ['grid-list'], content: <GridListMultipleSelection />, size: '1x2' },
  { components: ['tree'], content: <TreeMultipleSelection />, size: '1x2' },
  { components: ['navigation-tree'], content: <NavigationTreeDefault />, size: '1x3' },
  {
    components: ['tag'],
    content: (
      <>
        <TagIntents />
        <TagSizes />
        <TagGroupRemovable />
      </>
    ),
    size: '1x2',
  },
  { components: ['pagination'], content: <PaginationPages />, size: '2x1' },
  { components: ['breadcrumbs'], content: <BreadcrumbsDefault /> },
  { components: ['tabs'], content: <TabsDefault />, size: '1x2' },
  { components: ['disclosure'], content: <DisclosureDefault /> },
  {
    components: ['top-nav'],
    content: (
      <div className='w-full'>
        <TopNavDefault />
      </div>
    ),
    size: '2x1',
  },
  {
    components: ['alert'],
    content: (
      <>
        <AlertDefault />
        <AlertIntentError />
        <AlertIntentWarning />
        <AlertIntentSuccess />
      </>
    ),
    size: '1x2',
  },
  { components: ['meter'], content: <MeterThresholds />, size: '1x2' },
  {
    components: ['progress-bar'],
    content: (
      <>
        <ProgressBarDefault />
        <ProgressBarIndeterminate />
      </>
    ),
  },
  { components: ['loader'], content: <LoaderDefault /> },
  { components: ['skeleton'], content: <SkeletonDefault />, size: '1x2' },
  { components: ['empty-state'], content: <EmptyStateDefault />, size: '1x2' },
  { components: ['drop-zone'], content: <DropZoneDefault />, size: '1x2' },
  { components: ['file-trigger'], content: <FileTriggerDefault /> },
  { components: ['card'], content: <CardDefault />, size: '1x2' },
  {
    components: ['chat'],
    content: (
      <div className='w-full'>
        <ChatDefault />
      </div>
    ),
    size: '2x1',
  },
  { components: ['code-block'], content: <CodeBlockDiff />, size: '2x2' },
  { components: ['code-inline'], content: <CodeInlineDefault /> },
  { components: ['markdown'], content: <MarkdownDefault />, size: '2x3' },
  {
    components: ['heading'],
    content: (
      <div className='w-full'>
        <HeadingDefault />
      </div>
    ),
    size: '1x2',
  },
  { components: ['kbd'], content: <KbdKeyCombination /> },
  {
    components: ['avatar'],
    content: (
      <>
        <AvatarDefault />
        <AvatarWithImage />
        <AvatarSquare />
      </>
    ),
  },
  { components: ['separator'], content: <SeparatorDefault /> },
  { components: ['scroll-area'], content: <ScrollAreaDefault />, size: '1x2' },
  { components: ['fade-truncate'], content: <FadeTruncateDefault /> },
  { components: ['animated-text'], content: <AnimatedTextDefault /> },
  { components: ['animated-icon-container'], content: <AnimatedIconContainerCycle /> },
]
