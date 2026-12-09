---
title: "使用状态"
description: "在模板中读取状态、属性和实体信息。"
related:
  - docs: /docs/templating/types/
    title: 类型与转换
  - docs: /template-functions/states/
    title: "`states` 函数"
  - docs: /template-functions/state_attr/
    title: "`state_attr` 函数"
  - docs: /template-functions/is_state/
    title: "`is_state` 函数"
  - docs: /template-functions/has_value/
    title: "`has_value` 函数"
  - docs: /template-functions/#state
    title: 所有状态函数
  - docs: /template-functions/#entity
    title: 所有实体函数
---

Home Assistant 将你家中的一切都作为一组{% term entities %}（entities）来进行跟踪。每个实体都有一个**状态**（state，即其当前值），通常还有几个**属性**（attributes，即关于它的额外细节）。当你编写模板时，几乎总是在从一个或多个实体读取状态或属性。

本页介绍如何在模板中获取这些信息。

## 首先，去看看你的状态

在编写任何一行模板之前，先花五分钟看看{% my tools_states title="**设置** > **工具** > **状态**" %}页面。Home Assistant 在这里显示它所知道的每一个实体、其当前状态以及所有属性。

例如，你的室外温度传感器可能会显示如下内容：

```text
Entity:     sensor.outdoor_temperature
State:      22.5
Attributes:
  unit_of_measurement: °C
  device_class: temperature
  friendly_name: Outdoor temperature
```

这一个实体包含：

- 一个**实体 ID**（`sensor.outdoor_temperature`）。这是你用来查找它的名称。
- 一个**状态**（`22.5`）。这是实体的主要值。
- 几个**属性**（计量单位、设备类型、友好名称）。这些是伴随状态的额外信息。

当你编写 `{{ states('sensor.outdoor_temperature') }}` 时，Home Assistant 会查找那个确切的实体 ID 并返回其状态。就是这么直接。

{% tip %}
在编写模板时，请在单独的浏览器标签页中保持{% my tools_states title="**设置** > **工具** > **状态**" %}页面打开。你可以搜索实体，确切查看它们的状态和属性，并确保实体 ID 拼写正确。这是你能养成的最有用的调试习惯。
{% endtip %}

## 读取状态

[`states`](/home-assistant/template-functions/states/) 函数返回实体的当前状态。你将实体 ID 作为文本传给它。

{% example %}
template: |
  The kitchen light is {{ states('light.kitchen') }}.
output: "The kitchen light is on."
{% endexample %}

### 每个状态都是文本

这里有一个几乎每个人都会至少踩一次的坑。**Home Assistant 将每个实体的状态都存储为文本。**即使传感器看起来在给你一个数字，`states()` 返回的也是一段文本。所以 `states('sensor.outdoor_temperature')` 返回的是文本 `'22.5'`，而不是数字 `22.5`。

为什么这很重要？因为你无法用文本进行数学运算，而且将文本与数字比较会产生令人意外的结果。例如，`'6' < '10'` 是 `False`（文本按字母顺序排序，所以 `'6'` 排在 `'1'` 之后）。如果你直接进行数学运算，会得到错误或错误的结果。

{% example %}
template: |
  {{ states('sensor.outdoor_temperature') | float(0) + 5 }}
output: "27.5"
{% endexample %}

`| float(0)` 部分将文本转换为数字。`0` 是一个回退值：如果转换失败（也许传感器离线了），模板会使用 `0` 而不是崩溃。

**经验法则：**每当你要对传感器状态进行数学运算或数字比较时，先加上 `| float(0)` 或 `| int(0)`。这不是可选项，这就是模板的工作方式。

### 状态有 255 个字符的限制

存储在实体状态中的文本最多只能有 255 个字符。Home Assistant 强制执行此限制，以便状态能够放入数据库和仪表盘中。如果你的模板传感器需要生成更长的内容（比如一个名称列表、一个格式化的表格或一段长文字），请将其存储在属性中。属性没有同样的限制。

### 当实体缺失或不可用时

Home Assistant 有两个特殊的状态值用于处理出错的情况：

- **`unknown`** 表示实体存在，但 Home Assistant 目前不知道它的值。
- **`unavailable`** 表示实体完全无法访问。可能是设备离线，或者某个集成（integration）加载失败。

如果你请求一个根本不存在的实体，也会得到文本 `unknown`。

依赖实时值的模板应该优雅地处理这些情况。添加数字回退值（`| float(0)`）可以解决大多数数学问题。对于判断逻辑，请使用 [`has_value`](/home-assistant/template-functions/has_value/)（下文介绍）。

## 读取属性

属性携带关于实体的额外细节。灯具有亮度和颜色的属性。天气实体有预报数据的属性。媒体播放器有当前曲目的属性。

要读取属性，请使用 [`state_attr`](/home-assistant/template-functions/state_attr/)：

{% example %}
template: |
  The kitchen light is at {{ state_attr('light.kitchen', 'brightness') }}.
output: "The kitchen light is at 192."
{% endexample %}

与状态一样，如果实体不存在或属性未设置，你将得不到任何内容（`none`）。对于数学运算，请添加回退值：

{% example %}
template: |
  {{ state_attr('light.kitchen', 'brightness') | int(0) }}
output: "192"
{% endexample %}

你可以通过查看{% my tools_states title="**设置** > **工具** > **状态**" %}页面来找到实体的属性名称。

## 读取状态对象

[`states`](/home-assistant/template-functions/states/) 只返回文本形式的状态。要读取关于实体的更多信息，请使用其状态对象：`states.` 后跟实体 ID，例如 `states.sensor.outdoor_temperature`。

状态对象具有以下属性：

- `state`: The state, as text.
- `state_with_unit`: The state followed by its unit, such as `22.5 °C`. For sensors, the value is rounded the way Home Assistant shows it. Only available in templates.
- `attributes`: The attributes, such as `attributes.brightness`.
- `name`: The full name of the entity. By default, it includes the device name if the entity belongs to a device. To get only the entity name, use [`entity_name`](/home-assistant/template-functions/entity_name/). For an entity without a [unique ID](/home-assistant/faq/unique_id/), `entity_name` returns the same value as `name`.
- `entity_id`, `domain`, and `object_id`: The entity ID, and its two parts. For `sensor.outdoor_temperature`, the domain is `sensor` and the object ID is `outdoor_temperature`.
- `last_changed`, `last_updated`, and `last_reported`: When the state last changed, when the state or attributes last changed, and when the entity last reported its state. All three are in UTC.
- `context`: The [context](/home-assistant/docs/configuration/state_object/#context) of the state, which tells you what caused the change.

{% example %}
template: |
  It is {{ states.sensor.outdoor_temperature.state_with_unit }} outside.
output: "It is 22.5 °C outside."
{% endexample %}

如果实体不存在，状态对象为 `none`。读取其某个属性会得到空结果，但进一步读取，例如 `.attributes.unit_of_measurement`，会导致错误。请先检查是否为 `none`，例如，{% jinja %}{% if states.sensor.outdoor_temperature is not none %}{% endjinja %}。如果只需要读取状态或属性，`states()` 和 `state_attr()` 更安全。有关所有细节，请参阅[状态对象](/home-assistant/docs/configuration/state_object/#state-object)。

## 检查状态

你可以使用 `==` 比较状态，但有一个专门的函数更简洁，并且能毫无意外地处理缺失的实体：[`is_state`](/home-assistant/template-functions/is_state/)。

{% example %}
template: |
  {{ is_state('light.kitchen', 'on') }}
output: "True"
{% endexample %}

这读起来很自然：“`light.kitchen` 的状态是否等于 `on`？”。答案是 `True` 或 `False`。

对于属性也有一个对应的函数 [`is_state_attr`](/home-assistant/template-functions/is_state_attr/)：

{% example %}
template: |
  {{ is_state_attr('media_player.living_room', 'source', 'Spotify') }}
output: "True"
{% endexample %}

而 [`has_value`](/home-assistant/template-functions/has_value/) 检查实体是否具有可用的状态（不是 `unknown` 或 `unavailable`）：

{% example %}
template: |
  {% if has_value('sensor.outdoor_temperature') %}
    It is {{ states('sensor.outdoor_temperature') }}°C outside.
  {% else %}
    The outdoor sensor is unavailable.
  {% endif %}
output: "It is 22.5°C outside."
{% endexample %}

每当你想在仪表盘或通知中显示友好的消息而不是“unavailable”时，都可以使用 [`has_value`](/home-assistant/template-functions/has_value/)。

## 获取实体列表

`states.domain` 返回该{% term domain %}（domain，即实体 ID 的第一部分，如 `light.` 或 `sensor.`）中的每个实体。这就是你对实体组进行计数、过滤和遍历的方式。

{% example %}
template: |
  There are {{ states.light | count }} lights in total.
output: "There are 12 lights in total."
{% endexample %}

将其与 [`selectattr`](/home-assistant/template-functions/selectattr/) 结合使用，可以将列表过滤为你关心的内容。[`selectattr`](/home-assistant/template-functions/selectattr/) 可以读作“选择此属性等于此值的实体”：

{% example %}
template: |
  Lights that are on:
  {% for light in states.light | selectattr('state', 'eq', 'on') %}
    - {{ light.name }}
  {% endfor %}
output: |
  Lights that are on:
    - Kitchen
    - Hallway
    - Desk
{% endexample %}

## 模板更新的频率

自动更新的模板，例如[模板实体](/home-assistant/integrations/template/)或 Markdown 卡片中的模板，会在其使用的实体发生更改时重新渲染。为了保持轻量，Home Assistant 限制了使用许多实体的模板重新渲染的频率：

- 遍历所有状态的模板，例如 `states | selectattr('state', 'eq', 'unavailable') | list | count`，最多每分钟重新渲染一次。仅对所有实体计数的模板，例如 `states | count`，不受限制。它只在添加或删除实体时重新渲染。
- 遍历某个域中所有实体的模板，例如 `states.light`，最多每秒重新渲染一次。
- 对模板中直接提到的实体的更改，例如 `states('sensor.outdoor_temperature')` 中的实体，总是会让模板立即重新渲染。

有关详细信息，以及如何使用触发器（trigger）避免此限制，请参阅[更新速率限制](/home-assistant/integrations/template/#rate-limiting-updates)。

## 按区域、设备、标签或楼层查找实体

Home Assistant 提供了一系列函数，用于按你的组织方式查找分组的实体：

- [`area_entities`](/home-assistant/template-functions/area_entities/) 返回某个{% term area %}（area）中的每个实体。
- [`device_entities`](/home-assistant/template-functions/device_entities/) 返回与某个{% term device %}（device）关联的每个实体。
- [`label_entities`](/home-assistant/template-functions/label_entities/) 返回带有给定{% term label %}（label）的每个实体。
- [`floor_entities`](/home-assistant/template-functions/floor_entities/) 返回某个{% term floor %}（floor）上的每个实体。
- [`integration_entities`](/home-assistant/template-functions/integration_entities/) 返回由给定{% term integration %}（integration）创建的每个实体。

每个函数都有对应的反向函数（例如，[`area_devices`](/home-assistant/template-functions/area_devices/) 列出某个区域中的设备）。请在参考文档中浏览[区域](/home-assistant/template-functions/areas/)、[设备](/home-assistant/template-functions/devices/)、[楼层](/home-assistant/template-functions/floors/)和[标签](/home-assistant/template-functions/labels/)类别以查看完整集合。

下面是如何列出卧室中已打开的灯：

{% example %}
template: |
  Bedroom lights on:
  {% for entity in area_entities('bedroom') %}
    {% if entity.startswith('light.') and is_state(entity, 'on') %}
      - {{ state_attr(entity, 'friendly_name') }}
    {% endif %}
  {% endfor %}
output: |
  Bedroom lights on:
    - Bedroom ceiling
    - Bedside lamp
{% endexample %}

## `this` 变量（在模板实体中）

当你编写定义[模板实体](/home-assistant/integrations/template/)的模板时，`this` 指的是实体本身。当实体需要读取自身的状态或属性而不想硬编码其实体 ID 时，这很有用。例如，下面的传感器在室外传感器不可用时保持其上一个值：

{% example %}
automation: |
  template:
    - sensor:
        - name: "Outdoor temperature (last known)"
          unit_of_measurement: "°C"
          state: >
            {% if has_value('sensor.outdoor_temperature') %}
              {{ states('sensor.outdoor_temperature') }}
            {% else %}
              {{ this.state | float(none) }}
            {% endif %}
output: "22.5 (the last value, while the outdoor sensor is unavailable)"
{% endexample %}

该传感器有单位，因此其状态必须是数字。在它获得值之前，`this.state` 是 `unknown`，因此 [`float(none)`](/home-assistant/template-functions/float/) 会将其转换为 `none`。

读取自身实体的模板会在该实体更改时重新渲染。如果模板每次都更改该值，例如一个给自己的状态加一的计数器，它会不断自我更新。Home Assistant 会检测到这种循环，停止它，并记录一条“Template loop detected”警告。要计数某些内容，请改用[计数器（counter）](/home-assistant/integrations/counter/)辅助元素。

`this` 仅在 Home Assistant 知道模板属于哪个实体的情况下才存在。这意味着模板实体和某些自动化上下文中可用，但在{% my tools_template title="**设置** > **工具** > **模板**" %}中的**模板编辑器**中不可用。

## `trigger` 变量（在自动化中）

当自动化运行时，它会接收一个 `trigger` 变量，其中包含导致其运行的原因的详细信息。具体字段取决于{% term trigger %}（trigger）类型；[自动化触发器变量](/home-assistant/docs/automation/trigger-data/)页面列出了所有这些字段。

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ trigger.to_state.name }} was opened at
          {{ as_local(trigger.to_state.last_changed).strftime('%H:%M') }}.
output: "Front door was opened at 14:32."
{% endexample %}

`last_changed` 是 UTC 时间，因此示例在格式化之前使用 [`as_local`](/home-assistant/template-functions/as_local/) 将其转换为你本地的时区。

## 后续步骤

- 结合这些工具的现成示例位于[常见模板模式](/home-assistant/docs/templating/patterns/)页面。
- 状态和实体函数的完整列表在[模板函数参考](/home-assistant/template-functions/)中。
- 当模板没有给你预期的结果时，请参阅[调试模板](/home-assistant/docs/templating/debugging/)。
