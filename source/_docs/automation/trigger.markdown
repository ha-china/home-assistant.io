---
title: "自动化触发器"
description: "触发器在发生特定事件时启动自动化，例如门被打开、到达某个时刻、太阳落山或有人到家。"
related:
  - docs: /voice_control/custom_sentences/#to-add-a-custom-sentence-to-trigger-an-automation
    title: 添加自定义语句以触发自动化
  - docs: /docs/automation/targets/
    title: 自动化目标
  - docs: /docs/automation/durations/
    title: 自动化和脚本中的时长
---

触发器是自动化的一部分，它在发生特定事件时启动自动化，例如太阳落山、门被打开或按钮被按下。您可以在自动化编辑器的**当（When）**部分添加触发器。

当触发器响应时，自动化开始运行：Home Assistant 检查[条件](/home-assistant/docs/automation/condition/)，如果条件满足，则执行[动作](/home-assistant/docs/automation/action/)。每次运行都会记录在[追踪（trace）](/home-assistant/docs/automation/testing/#traces)中，其中显示了是哪个触发器启动了它。

## 触发器在特定时刻响应

触发器在特定时刻响应，而不是在某个状态持续为真时响应。例如，针对门被打开的触发器，是在门从关闭变为打开的那一刻响应。门保持打开期间，它不会再次响应。如果您保存自动化时门已经是打开的，触发器不会响应，直到门关闭并再次打开。

如果自动化应该只在某个状态为真期间执行某些操作，请将针对状态变化的触发器与针对该情形的条件结合使用。有关示例，请参阅[触发器响应变化](/home-assistant/docs/automation/how-automations-react-to-changes/#triggers-react-to-changes)。关于哪些变化算作变化，请参阅[什么算作变化](/home-assistant/docs/automation/how-automations-react-to-changes/#what-counts-as-a-change)。

## 什么可以触发自动化

家中或 Home Assistant 中发生的几乎所有事情都可以作为触发器，例如：

- 设备或实体发生变化：门被打开、检测到移动、温度超过某个值。
- 时间流逝：一天中的特定时刻、重复的时间间隔、日出或日落。
- 发生了某件事：按钮被按下、标签被扫描、Home Assistant 启动，或 webhook 被调用。
- 您对 Assist 说了什么：您定义的语句。

有关所有触发器的列表，请参阅[所有触发器](/home-assistant/triggers/)。适用于任何实体或事件的通用触发器在[触发器类型](#types-of-triggers)中介绍。

## 选择触发器

在自动化编辑器中选择**添加触发器**后，Home Assistant 会显示与您选择的目标或类型匹配的触发器。对于许多设备和测量值，最佳选择是名称与您想要发生的事情一致的触发器。例如，对于门传感器选择**门被打开**，对于温度读数选择**温度越过阈值**，对于功率读数选择**功率越过阈值**。

这些特定触发器会为您处理 Home Assistant 的细节。测量类触发器（如温度和功率触发器）会自动比较兼容的单位。例如，温度传感器可以以华氏度报告，而触发器阈值以摄氏度设置。

通用触发器（如**状态改变**和**数值状态越过阈值**）仍然可用。当您需要监视确切的状态、使用属性、使用没有更具体选项的触发器，或编辑现有 YAML 时，可以使用它们。

## 使用多个触发器

一个自动化可以有多个触发器。其中任何一个都可以启动自动化。如果触发器响应时自动化仍在运行，其[模式（mode）](/home-assistant/docs/automation/modes/)决定接下来发生什么。要根据响应的触发器执行不同的操作，请添加一个**由触发器触发（Triggered by）**条件并选择该触发器。具体步骤请参阅[创建动作依赖于不同触发器的自动化](#creating-an-automation-with-actions-that-depend-on-different-triggers)。

一个触发器也可以监视多个目标，例如一个房间里的所有灯。其**触发时机（Trigger when）**选项决定它是每次其中一个目标变化时都响应、只在第一个变化时响应，还是在所有目标都发生变化后响应一次。详情请参阅[自动化目标](/home-assistant/docs/automation/targets/#triggers-each-first-and-all)。要排除某些目标，例如房间里的一个移动传感器，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。

要只在两件事都为真时才启动自动化，请为每个变化添加一个触发器，并为这两件事各添加一个条件。有关示例，请参阅[当两件事必须都为真时](/home-assistant/docs/automation/how-automations-react-to-changes/#when-two-things-must-both-be-true)。

<a id="multiple-triggers"></a>
<a id="multiple-entity-ids-for-the-same-trigger"></a>

在 YAML 中，在 `triggers` 下列出每个触发器。其中任何一个都可以启动自动化：

```yaml
automation:
  triggers:
    - trigger: time_pattern
      minutes: 5
    - trigger: sun
      event: sunset
```

要用一个触发器监视多个实体，请在 `entity_id` 下列出它们。当其中任何一个实体发生变化时，触发器就会响应：

```yaml
automation:
  triggers:
    - trigger: state
      entity_id:
        - sensor.one
        - sensor.two
        - sensor.three
```

## YAML 中触发器的组成元素

在 YAML 中，触发器还可以包含以下元素：

- 触发器 ID
- 触发器变量

### 触发器 ID

在可视化自动化编辑器中，添加**由触发器触发（Triggered by）**条件时可以直接选择触发器。
Home Assistant 会为这些选择创建并管理所需的触发器 ID。

要设置特定的触发器 ID，可以[从用户界面编辑该 ID](#editing-the-id-of-a-trigger-from-the-ui)，或在 YAML 中修改 `id`。
如果省略 ID，Home Assistant 会使用触发器在触发器列表中的位置。
您可以在[由触发器触发](/home-assistant/conditions/trigger/)条件和动作中引用该 `id`。
ID 不必唯一。
要在一个条件中检查多个触发器，请在**由触发器触发**条件中选择所有这些触发器，而不是给它们相同的 ID。
如果触发器共享一个 ID，编辑器会显示警告并提供修复选项。
详情请参阅[由触发器触发](/home-assistant/conditions/trigger/#good-to-know)。

触发器 ID 允许您创建一个包含多个动作的自动化，每个动作依赖于不同的触发器。
动作通过触发器 ID 与触发器关联，只有当该触发器响应时才会运行。
要了解如何使用触发器 ID 创建自动化，请参阅[创建动作依赖于不同触发器的自动化](#creating-an-automation-with-actions-that-depend-on-different-triggers)。

#### YAML 示例

```yaml
automation:
  triggers:
    - trigger: event
      event_type: "MY_CUSTOM_EVENT"
      id: "custom_event"
    - trigger: mqtt
      topic: "living_room/switch/ac"
      id: "ac_on"
    - trigger: state  # This trigger will be assigned id="2"
      entity_id:
        - device_tracker.paulus
        - device_tracker.anne_therese
      to: "home"
```

### 触发器变量

触发器有两种不同类型的变量可用。它们的工作方式都类似于[脚本中的变量](/home-assistant/building-blocks/variables/)。

第一种变体允许您定义在触发器响应时设置的变量。这些变量可以使用模板，并且可以访问[the `trigger` 变量](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

第二种变体是设置在附加触发器时（当触发器可以包含模板值时）可用的变量。这些变量在自动化级别使用 `trigger_variables` 键定义。这些变量只能包含[受限模板](/home-assistant/docs/templating/limited-templates/)。如果模板的值发生变化，触发器不会重新应用。触发器变量是一项旨在支持在触发器中使用蓝图输入的功能。

```yaml
automation:
  trigger_variables:
    my_event: example_event
  triggers:
    - trigger: event
      # Able to use `trigger_variables`
      event_type: "{{ my_event }}"
      # These variables are evaluated and set when this trigger reacts
      variables:
        name: "{{ trigger.event.data.name }}"
```

## 触发器类型

每个触发器都有一个类型，取决于触发器的目标，通常对应于目标的 {% term domain %}。

有关所有集成中每个触发器的概览，请参阅[触发器参考](/home-assistant/triggers/)。

<a id="event-trigger"></a>

### 手动事件接收触发器

有关**手动事件接收**触发器的设置步骤、YAML 选项和示例，请参阅[手动事件接收触发器](/home-assistant/triggers/event/)。

### 地理位置触发器

有关地理位置触发器的设置步骤、YAML 选项和示例，请参阅[地理位置触发器](/home-assistant/triggers/geo_location/)。

### Home Assistant 触发器

有关 Home Assistant 触发器的设置步骤、YAML 选项和示例，请参阅 [Home Assistant 触发器](/home-assistant/triggers/homeassistant/)。

### MQTT 触发器

有关 MQTT 触发器的设置步骤、YAML 选项和示例，请参阅 [MQTT 触发器](/home-assistant/triggers/mqtt/)。

<a id="numeric-state-trigger"></a>

### 数值状态越过阈值触发器

有关**数值状态越过阈值**触发器的设置步骤、YAML 选项和示例，请参阅[数值状态越过阈值触发器](/home-assistant/triggers/numeric_state/)。

### 语句触发器

有关**语句**触发器的设置步骤、YAML 选项和示例，请参阅[语句触发器](/home-assistant/triggers/conversation/)。

#### 语句通配符

有关通配符语法和示例，请参阅[语句通配符](/home-assistant/triggers/conversation/#sentence-wildcards)。

<a id="state-trigger"></a>

### 状态改变触发器

有关**状态改变**触发器的设置步骤、YAML 选项和示例，请参阅[状态改变触发器](/home-assistant/triggers/state/)。

### 太阳触发器

#### 日落和日出触发器

在太阳落山或升起时响应，即太阳高度角达到 0° 时。

在自动化编辑器中，使用**日落**或**日出**触发器。有关设置步骤和选项，请参阅[日落](/home-assistant/triggers/sun.sunset/)和[日出](/home-assistant/triggers/sun.sunrise/)。以下 YAML 使用的是较旧的 `sun` 触发器，它仍然有效。

可以提供一个可选的时间偏移量，让它在太阳事件之前或之后的设定时间响应（例如，日落前 45 分钟）。负值使其在日出或日落之前响应，正值使其在之后响应。偏移量需要以秒数或 hh:mm:ss 格式指定。

{% tip %}
由于暮光（twilight）的持续时间在一年中有所不同，如果要在暮色或黎明期间启动自动化，请使用[黄昏（Dusk）](/home-assistant/triggers/sun.dusk/)、[黎明（Dawn）](/home-assistant/triggers/sun.dawn/)或[太阳高度角越过阈值](/home-assistant/triggers/sun.elevation_crossed_threshold/)触发器，而不是带时间偏移的日落或日出触发器。
{% endtip %}

```yaml
automation:
  triggers:
    - trigger: sun
      # Possible values: sunset, sunrise
      event: sunset
      # Optional time offset. This example will trigger 45 minutes before sunset.
      offset: "-00:45:00"
```

#### 太阳高度角触发器

有时您可能希望对自动化进行比简单的日落或日出更精细的控制，并指定太阳的精确高度角。这可用于将自动化分层，使其随着太阳在地平线上降低甚至低于地平线后依次发生。当“日落”事件发生时室外还不够暗，而您希望自动化在精确的太阳角度下（而不是时间偏移）稍后运行时，这也很有用，例如打开室外照明。对于大多数旨在在暮色或黎明期间运行的自动化，0° 到 -6° 之间的数值是合适的。

在自动化编辑器中，使用[太阳高度角越过阈值](/home-assistant/triggers/sun.elevation_crossed_threshold/)触发器。在 YAML 中，您也可以对 `sun.sun` 的高度角使用**数值状态越过阈值**触发器，如下例所示，它使用 -4°：

```yaml
automation:
  - alias: "Exterior lighting on when dark outside"
    triggers:
      - trigger: numeric_state
        entity_id: sun.sun
        attribute: elevation
        # Can be a positive or negative number
        below: -4.0
    actions:
      - action: switch.turn_on
        target:
          entity_id: switch.exterior_lighting
```

如果您想更精确，可以使用这个[太阳计算器](https://gml.noaa.gov/grad/solcalc/)，它可以帮助您估算任何特定时间的太阳高度角。然后据此从定义的暮光数值中进行选择。

尽管实际的光照量取决于天气、地形和地表覆盖，但它们的定义如下：

- 民用暮光（Civil twilight）：0° > 太阳角度 > -6°

  这就是普通人所说的暮光：在晴朗天气条件下，民用暮光大致是太阳光照足以让人眼清晰分辨地面物体的界限。这种光照程度使得大多数人户外活动无需人工光源。

- 航海暮光（Nautical twilight）：-6° > 太阳角度 > -12°
- 天文暮光（Astronomical twilight）：-12° > 太阳角度 > -18°

关于这一点的非常详尽的解释，请参阅 Wikipedia 上关于[Twilight](https://en.wikipedia.org/wiki/Twilight)的文章。

### 标签触发器

有关**标签**触发器的设置步骤、YAML 选项和示例，请参阅[标签触发器](/home-assistant/triggers/tag/)。

### 模板触发器

有关**模板**触发器的设置步骤、YAML 选项和示例，请参阅[模板触发器](/home-assistant/triggers/template/)。

### 时间模式触发器

有关**时间模式**触发器的设置步骤、YAML 选项和示例，请参阅[时间模式触发器](/home-assistant/triggers/time_pattern/)。

### 时间触发器

有关时间触发器的设置步骤、YAML 选项和示例，请参阅[时间触发器](/home-assistant/triggers/time/)。

### Webhook 触发器

有关 **Webhook** 触发器的设置步骤、YAML 选项和示例，请参阅 [Webhook 触发器](/home-assistant/triggers/webhook/)。

### 地理位置区域触发器

当实体进入或离开地理位置区域（zone）时，地理位置区域触发器会响应。实体可以是[person](/home-assistant/integrations/person/)或[device tracker](/home-assistant/integrations/device_tracker/)。

在自动化编辑器中，使用**进入地理位置区域**或**离开地理位置区域**触发器。有关设置步骤和选项，请参阅[进入地理位置区域](/home-assistant/triggers/zone.entered/)和[离开地理位置区域](/home-assistant/triggers/zone.left/)。以下 YAML 使用的是较旧的 `zone` 触发器，它仍然有效。

```yaml
automation:
  triggers:
    - trigger: zone
      entity_id: person.paulus
      zone: zone.home
      # Event is either enter or leave
      event: enter # or "leave"
```

## 触发器中不可用和未知状态的行为

大多数以实体为目标的触发器，在实体从 `unavailable` 或 `unknown` 状态转换时不会响应。例如，如果一个灯离线后又恢复，`light.turned_on` 触发器不会对该恢复做出响应。**状态改变**触发器会对该变化做出响应，例如从 `unavailable` 变为 `on`。

## 禁用触发器

您可以在不删除触发器的情况下禁用它。在自动化编辑器中，在触发器上选择**菜单** {% icon "mdi:dots-vertical" %} > **禁用**。在 YAML 中，向触发器添加 `enabled: false`。例如：

```yaml
# Example automation with a disabled trigger
automation:
  triggers:
    # This trigger is disabled, so the automation
    # does not start at sunset.
    - enabled: false
      trigger: sun.sunset

    # This trigger reacts, as it is not disabled.
    - trigger: time
      at: "15:32:00"
```

触发器也可以基于[受限模板](/home-assistant/docs/templating/limited-templates/)或蓝图输入来禁用。Home Assistant 在设置触发器时会评估这些：加载自动化时、重新加载自动化时，以及打开自动化时。在此期间它们不会更新。

```yaml
blueprint:
  name: "Sunrise and sunset"
  domain: automation
  input:
    enable_sunrise:
      name: "React to sunrise"
      selector:
        boolean:
    sunset_threshold:
      name: "Sunset threshold"
      selector:
        number:
          min: 0
          max: 100

trigger_variables:
  _sunset_threshold: !input sunset_threshold

triggers:
  - trigger: sun.sunrise
    enabled: !input enable_sunrise
  - trigger: sun.sunset
    enabled: "{{ _sunset_threshold < 50 }}"
```

## 合并触发器列表

{% note %}
此功能需要 Home Assistant 2024.10 或更高版本。如果在蓝图中使用此功能，请将蓝图的 `min_version` 设置为至少此版本。详情请参阅[蓝图模式文档](/home-assistant/docs/blueprint/schema/#min_version)。
{% endnote %}

在某些情况下，例如使用带有触发器选择器的蓝图时，您可能需要将第二个触发器列表插入到主触发器列表中。您可以通过在主触发器列表中添加一个仅包含 `triggers` 键的字典来实现，该键的值包含第二个触发器列表。这些随后会被展平为单个触发器列表。例如：

```yaml
blueprint:
  name: Nested Trigger Blueprint
  domain: automation
  input:
    usertrigger:
      selector:
        trigger:

triggers:
  - trigger: event
    event_type: manual_event
  - triggers: !input usertrigger
```

然后，这个蓝图自动化既可以由固定的 manual_event 触发器触发，也可以额外由触发器选择器中选择的任何触发器触发。这也适用于 `wait_for_trigger` 动作。

## 从用户界面编辑触发器的 ID

触发器 ID 是自动创建的，因此您无需自己设置。如果您希望通过自己选择的名称来引用触发器，例如在[由触发器触发](/home-assistant/conditions/trigger/)条件中、在模板中作为 `trigger.id`、在 YAML 中作为 `id`，则可以设置自己的 ID。

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}，并打开该自动化。
2. 在**当（When）**部分，在触发器右侧选择**菜单** {% icon "mdi:dots-vertical" %}，然后选择**编辑 ID**。
   - 结果：**编辑触发器 ID** 对话框打开。
3. 在**触发器 ID** 中，输入新的 ID。例如，`sun_has_set`。
4. 选择**提交**以保存新 ID。
5. 选择**保存**以保存自动化。

## 创建动作依赖于不同触发器的自动化

您无需为不同组的相关触发器和动作创建多个自动化，而是可以按照以下步骤在 UI 的可视化编辑器中构建单个自动化。

1. 前往**设置** > **自动化与场景**。
2. 在右下角，选择**创建自动化** > **创建新自动化**。
3. 在**当（When）**部分，选择**添加触发器**。
4. 使用搜索框搜索触发器，然后选择它。
5. 在**然后执行（Then do）**部分，选择**添加动作**，然后选择**块（Blocks）** > **选择（Choose）**。
6. 展开选项部分，选择**添加条件**，并从**按类型**列表中选择**由触发器触发**。
7. 在右侧的条件窗口中，选择您在步骤 4 中添加的触发器。如有需要，Home Assistant 会为该触发器创建一个 ID。
8. 在同一选项中，选择**添加动作**，并选择当相关触发器启动自动化时要运行的动作。
9. 在右侧的动作窗口中，选择目标或目标组，并输入所需的任何其他数据。
10. 要添加另一个触发器和相关选项，请重复步骤 3 到 9。
11. 选择**保存**。
