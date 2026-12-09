---
description: 在 Home Assistant 中使用节假日日历的说明。
ha_release: 2024.1
ha_domain: holiday
related:
  - docs: /integrations/calendar/
    title: 日历集成
  - docs: /integrations/workday/
    title: 工作日集成
---

**Holiday** {% term integration %} 集成会向 Home Assistant 添加一个包含某个国家（以及可选的该国某个地区）公共节假日的 {% term calendar %}。您可以用它在日历仪表盘上查看即将到来的节假日，并驱动自动化，例如在公共节假日保持百叶窗关闭，或在特定节假日打开节日彩灯。

节假日数据来自 [holidays](https://pypi.org/project/holidays/) 库，该库涵盖大量国家及其地区。无需账户或互联网连接。

## 支持的国家

该集成支持 [holidays](https://pypi.org/project/holidays/) 库所支持的所有国家和地区。添加集成时，**国家/地区**列表仅显示受支持的国家。有关国家、地区和节假日类别的完整列表，请参阅 [holidays 库的受支持实体列表](https://holidays.readthedocs.io/en/latest/#available-countries)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Country:
  description: "要显示节假日所在的国家。默认为您在 Home Assistant [常规设置](/home-assistant/docs/configuration/basic/)中设置的国家。"
Province:
  description: "国家的省、州或其他地区。某些地区有额外或不同的节假日。仅当所选国家有地区时才显示。"
Categories:
  description: "要包含的其他节假日类别，例如银行或学校节假日。公共节假日始终包含在内。仅当所选国家有其他类别时才显示。有关每个国家支持的类别，请参阅 [holidays](https://pypi.org/project/holidays/) 库。"
Include Sundays as holidays:
  description: "将所有星期日添加为该国的节假日。仅对支持此功能的国家显示，例如瑞典和挪威。默认关闭。"
Mark estimated Islamic holidays:
  description: "在日期为估算值的伊斯兰节假日名称中添加“estimated（估算）”。仅对支持此功能的国家显示。默认值取决于国家。"
Mark estimated Hindu holidays:
  description: "在日期为估算值的印度教节假日名称中添加“estimated（估算）”。仅对支持此功能的国家显示，例如不丹。默认开启。"
{% endconfiguration_basic %}

您可以多次添加该集成，例如显示多个国家或地区的节假日。每个国家、地区、类别和选项的组合只能添加一次。

{% include integrations/option_flow.md %}

{% configuration_basic %}
Categories:
  description: "要包含的其他节假日类别。公共节假日始终包含在内。仅当所选国家有其他类别时才显示。"
Include Sundays as holidays:
  description: "将所有星期日添加为该国的节假日。仅对支持此功能的国家显示，例如瑞典和挪威。默认关闭。"
Mark estimated Islamic holidays:
  description: "在日期为估算值的伊斯兰节假日名称中添加“estimated（估算）”。仅对支持此功能的国家显示。默认值取决于国家。"
Mark estimated Hindu holidays:
  description: "在日期为估算值的印度教节假日名称中添加“estimated（估算）”。仅对支持此功能的国家显示，例如不丹。默认开启。"
{% endconfiguration_basic %}

如果该国家没有其他类别且没有这些选项，则这些选项不可用。

要更改现有条目的省份或地区，或类别，请使用该条目上三点 {% icon "mdi:dots-vertical" %} 菜单中的**重新配置**。

## 支持的功能

**Holiday** 集成的每个条目都会创建一个包含一个 {% term entity %} 的服务 {% term device %}。

### 日历

- **节假日日历**
  - **描述**：一个只读日历，每个节假日都有一个全天事件。日历以国家命名，如果选择了地区，还会加上地区名，例如 `calendar.germany`。事件标题是节假日的名称，事件位置是日历的名称。如果多个节假日落在同一天，它们共享一个事件，标题按字母顺序列出所有节假日名称，用分号分隔。例如 `Christmas Day; Some other holiday`。
  - **状态**：节假日当天为**开启**，其他所有日子为**关闭**。
  - **属性**：属性显示下一个即将到来的节假日，例如其名称（`message`）、开始和结束时间以及位置。

{% term calendar %} 实体具有表示下一个即将到来事件（仅此一个）的状态和属性。日历触发器是一种更灵活的方式来驱动自动化，比使用实体状态限制更少。

## 节假日自动化示例

每个节假日日期都是一个日历事件，因此您可以使用日历触发器在节假日开始或结束时启动自动化。同一天的节假日共享一个标题合并后的事件，因此请检查标题是否包含节假日名称，而不是匹配完整标题。您还可以在条件中使用日历状态来检查今天是否为节假日。有关概览，请参阅[日历自动化](/home-assistant/integrations/calendar#automation)。您可以在条件和动作中使用[日历触发器变量](/home-assistant/docs/automation/trigger-data/#calendar-triggers)，例如事件的 `summary` 和 `location`。

{% include docs/paste_yaml_tip.md %}

### 自动化：在圣诞节打开圣诞彩灯

在圣诞节开始时打开您的节日彩灯。条件会检查节假日的名称，因此自动化只在圣诞节运行，而不会在其他节假日运行。当另一个节假日落在同一天时它也能正常工作。节假日名称必须与日历上显示的名称一致，这取决于您的语言。

- **触发器**：日历事件开始
  - **目标**：德国（`calendar.germany`）
- **条件**：事件标题包含 `Christmas Day`
- **动作**：打开灯
  - **目标**：圣诞彩灯（`light.christmas_lights`）

{% details "打开圣诞彩灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the Christmas lights on Christmas Day"
  triggers:
    - trigger: calendar
      event: start
      entity_id: calendar.germany
  conditions:
    - "{{ 'Christmas Day' in trigger.calendar_event.summary.split('; ') }}"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.christmas_lights
{% endexample %}

{% enddetails %}

### 自动化：在公共节假日保持窗帘关闭

在平常的日子早上打开窗帘，但在公共节假日让您睡个懒觉。条件会检查节假日日历是否为**关闭**，这意味着今天不是节假日。

- **触发器**：时间为 07:00
- **条件**：德国（`calendar.germany`）为**关闭**
- **动作**：打开窗帘
  - **目标**：卧室百叶窗（`cover.bedroom_blinds`）

{% details "在公共节假日保持窗帘关闭的 YAML 示例" %}

{% example %}
automation: |
  alias: "Open the bedroom blinds on non-holidays"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: state
      entity_id: calendar.germany
      state: "off"
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.bedroom_blinds
{% endexample %}

{% enddetails %}

## 数据更新

节假日数据包含在集成中，因此不会从互联网获取数据。日历在每天开始时更新其状态。新的节假日和修正来自 holidays 库的更新，这些更新包含在 Home Assistant 的更新中。

## 已知限制

- 日历是只读的。您无法添加、更改或删除节假日。
- 所有节假日都是全天事件。来自**半天**类别的节假日也显示为全天事件。
- 同一天的节假日共享一个事件。事件标题合并节假日名称，用分号分隔。
- 现有条目的国家无法更改。要显示另一个国家的节假日，请重新添加该集成。
- 如果国家支持，节假日名称使用 Home Assistant 的系统语言，该语言在**设置** > **系统** > **常规**下设置。否则，它们使用该国的主要语言。不会使用您在用户配置文件中选择的语言。语言在集成启动时设置，因此更改系统语言后，请重新加载该集成。
- 日历的名称在添加集成时以系统语言设置。之后更改语言时它不会改变。
- 日历只显示节假日，不显示普通工作日或周末。要检查某天是否为工作日，请使用 [Workday](/home-assistant/integrations/workday/) 集成。

## 故障排除

{% details "我的国家不在列表中" %}

### 症状：添加集成时国家不可用

添加集成时，您的国家没有出现在**国家/地区**列表中。

#### 描述

**国家/地区**列表仅显示 [holidays](https://pypi.org/project/holidays/) 库支持的国家。

#### 解决方法

查看[受支持国家列表](https://holidays.readthedocs.io/en/latest/#available-countries)。如果您的国家不受支持，您可以在 [holidays 库仓库](https://github.com/vacanza/holidays/issues)中提出请求。一旦添加支持，它将在以后的 Home Assistant 版本中可用。

{% enddetails %}

{% details "添加集成时提示“已配置”" %}

### 症状：“已配置”

当您添加集成或更改其设置时，表单显示消息“已配置。国家/省份/类别的每种组合只能有一个配置。”

#### 描述

具有相同国家、地区和类别的条目已存在。

#### 解决方法

使用现有条目，或选择不同的地区或不同的类别。

{% enddetails %}

{% details "“该国家没有可配置的其他类别”" %}

### 症状：无法打开选项

当您在条目上选择**配置**时，显示消息“该国家没有可配置的其他类别”。

#### 描述

所选国家只有公共节假日，因此没有可供选择的额外类别。

#### 解决方法

无需任何操作。公共节假日始终包含在内。

{% enddetails %}

{% details "节假日名称语言错误" %}

### 症状：节假日名称以其他语言显示

日历上的节假日名称不是您在 Home Assistant 中使用的语言。

#### 描述

该集成使用 Home Assistant 的系统语言，而不是您在用户配置文件中选择的语言。holidays 库也并非为每个国家都提供翻译。如果您的语言对该国家不可用，名称将使用该国的主要语言。语言仅在集成启动时设置。

#### 解决方法

1. 前往 {% my general title="**设置** > **系统** > **常规**" %}，检查**语言**是否已设置为您想要的语言。
2. 如果您更改了语言，请前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Holiday**，然后重新加载该条目。
3. 如果名称仍以其他语言显示，则您的语言在 holidays 库中对该国家不可用。

{% enddetails %}

{% details "节假日缺失或日期错误" %}

### 症状：节假日缺失或日期错误

您期望的节假日不在日历上，或者显示在错误的日期。

#### 描述

某些节假日仅适用于某个地区或某个附加类别，例如银行或学校节假日。节假日数据本身来自 holidays 库。

#### 解决方法

1. 检查您是否选择了正确的地区。要更改它，请使用该条目上三点 {% icon "mdi:dots-vertical" %} 菜单中的**重新配置**。
2. 检查该节假日是否属于某个附加类别。要添加类别，请在条目上选择**配置**。
3. 如果节假日仍然缺失或错误，请在 [holidays 库仓库](https://github.com/vacanza/holidays/issues)中报告。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
