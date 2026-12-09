---
title: "自动化和脚本中的动作"
description: "动作是自动化或脚本所做的事情。了解如何添加动作、选择其目标、设置其选项，以及使用响应数据和模板。"
toc: true
related:
  - docs: /actions/
    title: 可用动作列表
  - docs: /docs/automation/building-blocks/
    title: 构建模块
  - docs: /docs/automation/targets/
    title: 自动化目标
  - docs: /docs/templating/
    title: 模板
  - docs: /docs/tools/dev-tools/#actions-tab
    title: 工具中的动作选项卡
  - docs: /docs/automation/testing/
    title: 测试自动化
  - docs: /integrations/script/
    title: 脚本
---

{% term action %}（动作）是自动化或脚本中让某件事发生的部分，例如打开灯、发送通知或激活[场景](/home-assistant/docs/scene/)。当[触发器](/home-assistant/docs/automation/trigger/)启动一个自动化并且其[条件](/home-assistant/docs/automation/condition/)满足时，自动化会运行它的动作。脚本在您启动它时运行其动作。自动化和脚本使用相同的动作。

每个动作只做一件事。例如，**打开灯**会打开灯。有关所有动作的说明，请参阅[可用动作列表](/home-assistant/actions/)。

有些动作控制自动化本身，例如关闭另一个自动化。有关这些动作，请参阅[用于自动化的动作](/home-assistant/docs/automation/basics/#actions-for-automations)。

## 动作的组成部分

许多动作包含以下部分中的一部分：

- 目标：动作控制的对象，例如客厅的灯。
  - 详情请参阅[动作目标](#action-targets)。
- 选项：动作所做事情的细节，例如灯的亮度。
  - 详情请参阅[动作选项](#action-options)。
- 响应数据：动作返回的内容，例如下一周的日历事件。
  - 详情请参阅[动作响应数据](#action-response-data)。

## 动作按顺序运行

自动化或脚本会从上到下依次运行其动作。

因此：

- 如果动作之间的条件不满足，条件之后的动作不会运行。详情请参阅[条件](/home-assistant/building-blocks/condition/)。
- 如果某个动作失败，失败动作之后的动作不会运行。若要无论如何都继续运行，请参阅[在步骤失败时继续](/home-assistant/docs/automation/building-blocks/#continuing-when-a-step-fails)。
- 动作不会同时运行。若要同时运行动作，请使用[并行运行](/home-assistant/building-blocks/parallel/)。

## 动作和构建模块

构建模块控制动作是否运行、何时运行以及以何种顺序运行。例如，构建模块可以检查条件、等待几秒钟、重复步骤或在步骤之间进行选择。要在编辑器中添加构建模块，请选择**添加动作**，然后选择**模块**。有关步骤如何运行，请参阅[构建模块](/home-assistant/docs/automation/building-blocks/)。有关所有构建模块，请参阅[构建模块列表](/home-assistant/building-blocks/)。

## 内置动作

大多数动作来自集成。有两个动作是[内置于自动化和脚本中的](/home-assistant/actions/#built_in)：

- [**触发手动事件**](/home-assistant/actions/event/)：让一个自动化告诉另一个自动化发生了某件事。
- [**设置对话响应**](/home-assistant/actions/set_conversation_response/)：设置 Assist 在句子触发器之后说什么。

内置动作只能作为自动化或脚本中的步骤使用。您无法从 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %} 或仪表盘按钮直接运行它们，而且它们没有目标。

## 在编辑器中添加动作

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择一个自动化。要编辑脚本，请前往**脚本**选项卡并选择该脚本。
2. 在自动化的**然后执行**部分或脚本的**序列**部分中，选择**添加动作**。
3. 搜索并选择该动作，例如**打开灯**。
   - 您也可以先在**按目标**下选择要控制的对象，然后再选择动作。
4. 如果该动作有目标，请在**目标**下选择它应控制的对象。
   - 详情请参阅[动作目标](#action-targets)。
5. 填写该动作的其他选项。
   - 详情请参阅[动作选项](#action-options)。
6. 选择**保存**。

## 在 YAML 中添加动作

在 YAML 中，使用 `action` 加上动作的名称，并可选地使用 `target` 和 `data`。要为动作命名，请使用 `alias`。在编辑器中，您可以通过**菜单** {% icon "mdi:dots-vertical" %} > **重命名**设置相同的名称。详情请参阅[重命名触发器、条件或动作](/home-assistant/docs/automation/editor/#renaming-a-trigger-condition-or-action)。

{% example %}
action: |
  alias: "Bedroom lights on"
  action: light.turn_on
  target:
    entity_id: light.bedroom
  data:
    brightness: 100
{% endexample %}

有关 `target` 和 `data` 的详情，请参阅[动作目标](#action-targets)和[动作选项](#action-options)。有关动作在自动化或脚本步骤列表中的位置，请参阅[在 YAML 中编写步骤](/home-assistant/docs/automation/building-blocks/#writing-steps-in-yaml)。

在较旧的 YAML 中，您可能会看到激活{% term scene %}（场景）的快捷方式。它与[**激活场景**](/home-assistant/actions/scene.turn_on/)动作的作用相同。当您在编辑器中打开该步骤时，编辑器会将其更改为 `action: scene.turn_on`。

{% example %}
action: |
  scene: scene.morning_living_room
{% endexample %}

## 动作目标

目标是动作所控制的对象。在**目标**下，您可以选择实体（entity）、设备、区域、楼层和标签，或它们的组合。当您选择一个区域、楼层或标签时，动作会控制其中支持该动作的匹配实体。例如，如果**打开灯**以某个区域为目标，该区域内的所有灯都会打开。要了解哪些实体属于某个目标，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。要排除其中一些实体，例如某个区域中除一盏灯之外的所有灯，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。

在 YAML 中，在 `target` 下输入动作所控制的对象。`target` 至少包含以下之一：`entity_id`、`device_id`、`area_id`、`floor_id` 或 `label_id`。其中每一项都可以是一个列表。请使用小写的 ID，而不是名称。要排除某些实体，请添加一个 exclude 块。详情和示例请参阅[YAML 中的目标](/home-assistant/docs/automation/targets/#targets-in-yaml)。


以下示例使用一个动作打开客厅区域中的灯、两个灯设备以及两个灯实体：

{% example %}
action: |
  action: light.turn_on
  target:
    area_id: living_room
    device_id:
      - ff22a1889a6149c5ab6327a8236ae704
      - 52c050ca1a744e238ad94d170651f96b
    entity_id:
      - light.hallway
      - light.landing
{% endexample %}

## 动作选项

大多数动作除了目标之外还有选项。例如，**打开灯**有亮度和颜色选项。这些选项显示在**目标**下方。

- 必填选项没有复选框。您始终需要填写它们。
- 其他选项带有复选框。要使用某个选项，请选中其复选框。
- 某些选项只有在所选目标支持它们时才会显示。

每个动作都有自己的页面，包含其所有选项，例如[打开灯](/home-assistant/actions/light.turn_on/)。

在 YAML 中，选项放在 `data` 下：

{% example %}
action: |
  action: light.turn_on
  target:
    entity_id: light.living_room
  data:
    brightness: 120
    rgb_color:
      - 255
      - 0
      - 0
{% endexample %}

<a id="use-templates-to-handle-response-data"></a>

## 动作响应数据

有些动作会返回数据，您可以在自动化或脚本的后续步骤中使用这些数据。这些数据称为_动作响应数据_。动作会为动态的或庞大的、不适合放在实体状态中的信息返回响应数据。例如，响应数据可以是接下来一周即将到来的日历事件，或详细的驾车路线。

要使用响应数据，请将其存储在一个[变量](/home-assistant/building-blocks/variables/)中。您可以为变量选择任意名称。

- 在编辑器中，返回数据的动作会显示一个**响应变量**字段。如果该字段旁边有复选框，请先选中该复选框。然后输入变量的名称。
- 在 YAML 中，使用 `response_variable`。

以下示例将接下来 24 小时的日历事件存储在变量 `agenda` 中。

{% example %}
action: |
  action: calendar.get_events
  target:
    entity_id: calendar.school
  data:
    duration:
      hours: 24
  response_variable: agenda
{% endexample %}

在同一自动化或脚本的后续步骤中，您可以在模板中使用变量 `agenda`。以下示例在通知中发送这些事件。

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.email
  data:
    title: "Daily agenda for {{ now().date() }}"
    message: >-
      Your agenda for today:
      {% for event in agenda['calendar.school'].events %}
      {{ event.start }}: {{ event.summary }}
      {% endfor %}
{% endexample %}

### 必需和可选的响应数据

动作处理响应数据的方式有以下几种：

- 有些动作总是返回数据。例如，`calendar.get_events` 返回日历的事件。对于这些动作，响应变量是必需的。如果您省略它，动作在运行时会失败，自动化或脚本会停止。
- 有些动作可以返回数据。例如，`conversation.process` 可以返回对话代理的回复。对于这些动作，响应变量是可选的。如果您设置了它，数据会存储在该变量中。如果您省略它，动作仍会运行，但其数据不会被存储。
- 大多数动作不返回数据。在编辑器中，它们不显示**响应变量**字段。如果您在 YAML 中为这些动作之一添加 `response_variable`，动作在运行时会失败，自动化或脚本会停止。

要了解某个动作是否返回数据，请在其编辑器中将该动作添加到自动化或脚本中。如果该动作返回数据，它会显示一个**响应变量**字段。如果该字段旁边有复选框，则响应变量是可选的。如果没有复选框，则响应变量是必需的。

要查看动作返回的数据，请在 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %} 中执行该动作。数据显示在**响应**下方。有关步骤，请参阅[执行动作](/home-assistant/docs/tools/dev-tools/#performing-an-action)。

### 响应数据的样子

响应数据是一组键，每个键都有一个值。它包含哪些键取决于动作：

- 以实体为目标的动作，例如 `calendar.get_events` 或 `weather.get_forecasts`，会为每个实体返回一个条目。每个条目的键是实体 ID。这就是为什么前面的示例使用 `agenda['calendar.school']`。即使动作只以一个实体为目标，也要使用实体 ID。
- 其他动作返回它们自己的键。要查看它们，请在 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %} 中执行该动作。有关步骤，请参阅[执行动作](/home-assistant/docs/tools/dev-tools/#performing-an-action)。

### 来自脚本的响应数据

脚本也可以返回响应数据。要返回数据，脚本使用带有响应变量的[停止](/home-assistant/building-blocks/stop/)构建模块。

要使用这些数据，请将脚本作为动作运行，例如 `script.morning_report`。对于脚本，响应变量是可选的。如果您使用 `script.turn_on` 启动脚本，您将无法获得其数据。该动作会启动脚本并立即继续，而不会等待它完成。

一些运行您自己的命令的集成也可以返回数据，例如 [RESTful Command](/home-assistant/integrations/rest_command/)、[Shell Command](/home-assistant/integrations/shell_command/) 和 [Python Scripts](/home-assistant/integrations/python_script/)。对于这些动作，响应变量同样是可选的。

## 动作中的模板

通过[模板](templating)，动作可以在运行时决定要做什么。在文本字段（例如通知的消息）中，您可以直接输入模板。对于其他模板，例如针对动作本身、其目标或其所有选项的模板，请在动作上选择**菜单** {% icon "mdi:dots-vertical" %} > **在 YAML 中编辑**。

### 使用模板选择动作

模板可以选择要执行哪个动作。例如，以下动作根据温度打开或关闭一个开关。

{% example %}
action: |
  action: >
    {% if states('sensor.temperature') | float(15) > 15 %}
      switch.turn_on
    {% else %}
      switch.turn_off
    {% endif %}
  target:
    entity_id: switch.ac
{% endexample %}

### 使用模板设置目标和选项

模板还可以设置您传递给动作的目标和选项。

{% example %}
action: |
  action: climate.set_temperature
  target:
    entity_id: >
      {% if now().hour >= 22 %}
        climate.bedroom
      {% else %}
        climate.living_room
      {% endif %}
  data:
    temperature: "{{ 18 if now().hour >= 22 else 21 }}"
{% endexample %}

模板还可以以字典的形式一次性返回所有选项。当不同的情况需要不同的选项而不仅仅是不同的值时，请使用此方法。

{% example %}
action: |
  action: climate.set_temperature
  target:
    entity_id: climate.living_room
  data: >
    {% if states('sensor.temperature_living') | float(19) < 19 %}
      {"hvac_mode": "heat", "temperature": 21}
    {% else %}
      {
        "hvac_mode": "heat_cool",
        "target_temp_low": 19,
        "target_temp_high": 24
      }
    {% endif %}
{% endexample %}

<a id="running-the-actions-directly"></a>

## 测试动作

要检查某个动作的作用，可以单独运行它，而无需等待触发器，也无需运行整个自动化或脚本。动作会立即执行。例如，灯会打开，或者通知会被发送。

- 要运行已添加的动作，请在该动作上选择**菜单** {% icon "mdi:dots-vertical" %} > **运行动作**。有关步骤和结果，请参阅[测试动作](/home-assistant/docs/automation/testing/#testing-an-action)。
- 要一次性运行自动化的所有动作，请参阅[测试所有动作](/home-assistant/docs/automation/testing/#testing-all-the-actions)。
- 要在添加动作之前试用它，请前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}。有关步骤，请参阅[动作选项卡](/home-assistant/docs/tools/dev-tools/#actions-tab)。

[templating]: /docs/templating/
