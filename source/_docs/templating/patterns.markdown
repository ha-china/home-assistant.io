---
title: "常见模板模式"
description: "以菜谱形式收录的实用模板技巧，涵盖你真正想用模板完成的事情。"
related:
  - docs: /docs/templating/types/
    title: 类型与转换
  - docs: /template-functions/selectattr/
    title: "`selectattr` 过滤器"
  - docs: /template-functions/rejectattr/
    title: "`rejectattr` 过滤器"
  - docs: /template-functions/map/
    title: "`map` 过滤器"
  - docs: /template-functions/namespace/
    title: "`namespace` 函数"
  - docs: /template-functions/from_json/
    title: "`from_json` 过滤器"
  - docs: /docs/templating/debugging/
    title: 模板调试
---

当你能找到一个已经实现了你所需功能的示例时，模板才能发挥最大作用。本页面收集了那些反复出现的场景的实用配方：统计数量、汇总数据、生成通顺的句子，以及处理可能缺失的值。

每个配方都会说明它的作用，展示一个可用的模板，并链接到所用函数的参考页面。复制你需要的模板，替换成你自己的实体 ID，再调整措辞即可。

## 统计实体

统计是模板最常见的用途之一。“有多少盏灯开着？”“有多少扇窗开着？”这些模板每次都遵循相同的结构：列出实体、过滤它们、统计结果。

{% tip %}
如果你只需要知道这些实体中是否有任何一个处于开启状态，可以使用[分组辅助元素（Group helper）](/home-assistant/integrations/group/)将它们聚合起来。默认情况下，只要至少有一个成员开启，它的状态就是开启。但它不会显示数量，所以要统计数量，请使用下面的模板之一。
{% endtip %}

**统计有多少盏灯开着：**

{% example %}
template: |
  {{ states.light | selectattr('state', 'eq', 'on') | list | count }}
output: "3"
{% endexample %}

从左到右阅读这个模板：取出所有的灯，只保留状态为 `on` 的，将其转换为列表，然后统计列表中的项目数。

**统计有多少扇门开着：**

{% example %}
template: |
  {{
    states.binary_sensor
    | selectattr('attributes.device_class', 'eq', 'door')
    | selectattr('state', 'eq', 'on')
    | list | count
  }}
output: "2"
{% endexample %}

这里的过滤更严格。首先只保留设备类别（device class）为 `door` 的二进制传感器，然后只保留状态为 `on` 的（表示门的二进制传感器在门打开时报告 `on`）。

参见 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`list`](/home-assistant/template-functions/list/) 和 [`count`](/home-assistant/template-functions/count/)。

## 查找最高或最低值

当你有多个同类传感器时，你常常想找出其中的极值。最暖和的房间。最冷的冰箱。电量最低的电池。最大的功率。

{% tip %}
[分组辅助元素（Group helper）](/home-assistant/integrations/group/)可以从一组传感器中选取最小值、最大值或平均值，并将其作为一个普通传感器呈现。如果你只需要这个值，就无需使用模板。
{% endtip %}

**电量最低的电池：**

{% example %}
template: |
  {{
    states.sensor
    | selectattr('attributes.device_class', 'eq', 'battery')
    | selectattr('entity_id', 'has_value')
    | map(attribute='state')
    | map('float')
    | min
    | round(0)
  }}%
output: "18%"
{% endexample %}

我们收集所有电池传感器，使用 [`has_value`](/home-assistant/template-functions/has_value/) 移除任何处于 `unknown` 或 `unavailable` 状态的传感器，将它们的状态转换为数字，然后由 [`min`](/home-assistant/template-functions/min/) 选出最小值。`| float` 转换非常重要，因为传感器状态是文本，按字母顺序比较文本会得到错误的结果（`"9"` 会胜过 `"23"`，因为 `"9"` 排在 `"2"` 之后）。

**最暖和的房间（带房间名称）：**

上一个示例只给出了值，却没有说明它来自哪个传感器。当你两者都需要时，可以遍历传感器，并用 [`namespace`](/home-assistant/template-functions/namespace/) 记录胜出者：

{% example %}
template: |
  {% set temps = states.sensor
     | selectattr('attributes.device_class', 'eq', 'temperature')
     | selectattr('entity_id', 'has_value')
     | list %}
  {% set ns = namespace(warmest=temps[0]) %}
  {% for sensor in temps %}
    {% if sensor.state | float > ns.warmest.state | float %}
      {% set ns.warmest = sensor %}
    {% endif %}
  {% endfor %}
  {{ ns.warmest.name }}: {{ ns.warmest.state }}°C
output: "Kitchen: 23.5°C"
{% endexample %}

过滤方式与之前相同，但这次不是提取值后丢失它们所属的实体信息，而是保留完整的实体引用。循环将每个传感器的状态作为数字进行比较，并记住胜出者。最后，我们就可以同时显示名称和值。

另请参见 [`map`](/home-assistant/template-functions/map/) 和 [`namespace`](/home-assistant/template-functions/namespace/)。

## 从传感器安全地获取数字

这一节值得单独列出，因为它实在太常用了。传感器返回的状态是文本，即使内容看起来像数字。如果你直接对这段文本进行数学运算，就会报错。解决方法始终相同：带后备值进行转换。

{% example %}
template: |
  {% set temp = states('sensor.outdoor_temperature') | float(0) %}
  {{ temp | round(1) }}°C
output: "22.5°C"
{% endexample %}

小数使用 [`float(0)`](/home-assistant/template-functions/float/)，整数使用 [`int(0)`](/home-assistant/template-functions/int/)。括号中的 `0` 是后备值：如果传感器离线或报告了无法转换为数字的内容，模板会使用 `0` 而不是崩溃。

请选择一个对你的场景有意义后备值。对于温度，`0` 可能具有误导性。对于计数器，`0` 没问题。对于功率，`0` 是准确的。想一想出错时应该发生什么。

## 用名称列表构建句子

发送通知时，写成“厨房、走廊、书桌”显得很机械。“厨房、走廊和书桌已开启。”读起来好得多。下面这个模板使用规范的牛津逗号来完成这种格式化：

**所有开启的灯，合成一句话：**

{% example %}
template: |
  {% set lights = states.light
     | selectattr('state', 'eq', 'on')
     | map(attribute='name') | list %}
  {% if lights | count == 0 %}
    No lights are on.
  {% elif lights | count == 1 %}
    {{ lights[0] }} is on.
  {% elif lights | count == 2 %}
    {{ lights[0] }} and {{ lights[1] }} are on.
  {% else %}
    {{ lights[:-1] | join(', ') }}, and {{ lights[-1] }} are on.
  {% endif %}
output: "Kitchen, Hallway, and Desk are on."
{% endexample %}

这个模板处理三种情况：没有、恰好一个、或多个。关键在于 `lights[:-1]` 表示“除最后一项外的所有项目”，而 `lights[-1]` 表示“最后一项”。这样我们就能在最后一个名称前加上“and”。

参见 [`join`](/home-assistant/template-functions/join/) 和 [`map`](/home-assistant/template-functions/map/)。

## 选择正确的词：单复数

“1 扇门开着”和“3 扇门开着”都需要听起来正确。模板使用一个小的[内联 `if`](/home-assistant/docs/templating/loops-and-conditions/#inline-if-for-one-liners) 来处理这个问题。

{% example %}
template: |
  {% set count = states.binary_sensor
     | selectattr('attributes.device_class', 'eq', 'door')
     | selectattr('state', 'eq', 'on') | list | count %}
  {{ count }} door{{ 's' if count != 1 }}
  {{- ' is' if count == 1 else ' are' }} open.
output: "2 doors are open."
{% endexample %}

这里有两个小技巧：`{{ 's' if count != 1 }}` 在数量不为 1 时添加一个 `s`（所以是“doors”而不是“door”），而 `{{ 'is' if count == 1 else 'are' }}` 选择正确的动词。

## 时间差

Home Assistant 会记录每个状态最后一次变化的时间，你可以在模板中从任何状态获取该时间戳。这就打开了“多久之前”这类问题的大门。

**前门多久之前发生了变化？**

{% example %}
template: |
  The front door changed {{
    time_since(states.binary_sensor.front_door.last_changed)
  }} ago.
output: "The front door changed 15 minutes ago."
{% endexample %}

[`time_since`](/home-assistant/template-functions/time_since/) 会生成易于阅读的文本，例如“15 minutes”或“2 hours”。

**是否已经超过 10 分钟？**

{% example %}
template: |
  {{
    (now() - states.binary_sensor.front_door.last_changed)
    .total_seconds() > 600
  }}
output: "True"
{% endexample %}

`now()` 给你当前时刻。两个时刻相减得到它们之间的时长。`.total_seconds()` 将该时长转换为秒数，而 `600` 就是十分钟。这个模式非常适合“仅在前门打开超过 10 分钟时才通知我”这类条件。

参见 [`now`](/home-assistant/template-functions/now/) 和 [`time_since`](/home-assistant/template-functions/time_since/)。

## 格式化时间戳

人们阅读日期和时间的方式五花八门。模板使用 `strftime`（标准的日期格式化工具）将时间戳转换成你想要的任何形式。

{% example %}
template: |
  {{ now().strftime('%A %B %-d at %H:%M') }}
output: "Saturday April 4 at 14:30"
{% endexample %}

那些神秘的字符（`%A`、`%B`、`%H`、`%M`）是格式代码。每个代码代表日期或时间的一部分。你可以将它们与普通文本自由组合。

常用代码：

- `%H:%M` 表示 24 小时制时间（`14:30`）。
- `%I:%M %p` 表示带 AM/PM 的 12 小时制时间（`02:30 PM`）。
- `%A` 表示完整的星期名称（`Saturday`）。
- `%B` 表示完整的月份名称（`April`）。
- `%Y-%m-%d` 表示 ISO 风格的日期（`2026-04-04`）。

如果你需要不常见的格式，Python 文档中有[完整的格式代码列表](https://docs.python.org/3/library/datetime.html#strftime-and-strptime-format-codes)。

## 跨传感器求和

当你有多个测量同一事物的传感器时，对它们求和就能得到整个家庭的总值。总功率、总用水量、在家总人数。

{% tip %}
带有 `sum` 类型的[分组辅助元素（Group helper）](/home-assistant/integrations/group/)会对其成员求和，并将结果作为一个传感器呈现。特别是对于能源，[能源仪表盘](/home-assistant/docs/energy/)会自动处理总量。
{% endtip %}

**所有功率传感器的总功率：**

{% example %}
template: |
  {{ states.sensor
     | selectattr('attributes.device_class', 'eq', 'power')
     | selectattr('entity_id', 'has_value')
     | map(attribute='state') | map('float') | sum | round(1) }} W
output: "427.3 W"
{% endexample %}

步骤：只保留功率传感器，跳过离线的，提取它们的状态，转换为数字，求和，并对总数四舍五入。参见 [`sum`](/home-assistant/template-functions/sum/)。

## 解析 JSON

REST 传感器、MQTT 主题和命令行传感器通常以 JSON 形式返回数据。[`from_json`](/home-assistant/template-functions/from_json/) 将 JSON 文本转换为可以用点和方括号读取的内容。

{% example %}
template: |
  {% set data = '{"temp": 22.5, "humidity": 60}' | from_json %}
  Temperature: {{ data.temp }}°C
  Humidity: {{ data.humidity }}%
output: |
  Temperature: 22.5°C
  Humidity: 60%
{% endexample %}

在实际使用中，你会传入一个变量（例如来自 MQTT 载荷的 `value`），而不是硬编码的文本。

## 处理缺失值

Home Assistant 实体可能会消失、离线或报告 `unknown`。不处理这些情况的模板会产生嘈杂的输出或直接报错。请加上安全网。

**使用 [`default`](/home-assistant/template-functions/default/)：**

{% example %}
template: |
  {{ state_attr('sensor.might_not_exist', 'unit') | default('not available', true) }}
output: "not available"
{% endexample %}

[`default`](/home-assistant/template-functions/default/) 过滤器会用你选择的值替换缺失值。当第二个参数为 `true` 时，它还会替换 `None`，而 [`state_attr`](/home-assistant/template-functions/state_attr/) 在实体或属性缺失时返回的就是 `None`。`default` 对 [`states`](/home-assistant/template-functions/states/) 无济于事：对于缺失的实体，`states()` 返回文本 `unknown`，这并不是缺失值。要检查实体，请使用 `has_value`。

**使用 [`has_value`](/home-assistant/template-functions/has_value/)：**

{% example %}
template: |
  {% if has_value('sensor.outdoor_temperature') %}
    {{ states('sensor.outdoor_temperature') }}°C
  {% else %}
    Temperature is not available.
  {% endif %}
output: "22.5°C"
{% endexample %}

当你希望对缺失数据采用完全不同的分支，而不仅仅是替换一个词时，请使用 [`has_value`](/home-assistant/template-functions/has_value/)。

## 按设备类别查找实体

**设备类别（device class）**告诉 Home Assistant 传感器测量的是什么类型的东西：温度、湿度、电池、功率、门、运动等等。按设备类别过滤是找出“所有 X 类传感器”最可靠的方式，无需逐一列出名称。

{% tip %}
在仪表盘上，[Tile 卡片](/home-assistant/dashboards/tile/)网格可以清晰地展示单个实体。当你需要在自动化或通知中以文本形式呈现结果时，模板才是合适的工具。
{% endtip %}

**家中所有温度传感器：**

{% example %}
template: |
  {% for sensor in states.sensor
     | selectattr('attributes.device_class', 'eq', 'temperature')
     | selectattr('entity_id', 'has_value') %}
    {{ sensor.name }}: {{ sensor.state }}°C
  {% endfor %}
output: |
  Living room: 22.5°C
  Kitchen: 23.5°C
  Bedroom: 20.1°C
{% endexample %}

**所有打开的门和窗：**

{% example %}
template: |
  {{
    states.binary_sensor
    | selectattr('attributes.device_class', 'in', ['door', 'window'])
    | selectattr('state', 'eq', 'on')
    | map(attribute='name') | join(', ')
  }}
output: "Front door, Kitchen window"
{% endexample %}

这个模式始终相同：取出实体列表，只保留你关心的设备类别，去掉离线的，然后对剩余列表做任何你需要的事情。将 `temperature` 换成 `humidity`、`battery`、`power` 或任何其他设备类别，即可覆盖不同类型的传感器。

**特定楼层上的所有温度传感器：**

{% example %}
template: |
  {% set floor_sensors = floor_entities('first_floor') %}
  {% for entity in floor_sensors %}
    {% if entity.startswith('sensor.')
       and is_state_attr(entity, 'device_class', 'temperature') %}
      {{ state_attr(entity, 'friendly_name') }}: {{ states(entity) }}°C
    {% endif %}
  {% endfor %}
output: |
  Living room: 22.5°C
  Kitchen: 23.5°C
{% endexample %}

这将 [`floor_entities`](/home-assistant/template-functions/floor_entities/) 与设备类别检查结合在一起。如果你想改为按区域或标签过滤，可以用相同结构使用 [`area_entities`](/home-assistant/template-functions/area_entities/) 或 [`label_entities`](/home-assistant/template-functions/label_entities/)。

## 按标签聚合实体

{% term Labels %}让你能以不匹配区域/楼层结构的方式对实体进行分组。一个经典用途是收集你想要一起控制的所有东西，例如“供暖区域”中的所有 TRV（恒温散热器阀）或所有散热器。

**任何正在请求供暖的散热器（锅炉需求信号）：**

{% example %}
template: |
  {{
    label_entities('Heating Zone')
    | select('is_state_attr', 'hvac_action', 'heating')
    | list | count > 0
  }}
output: "True"
{% endexample %}

只要至少有一个带有 `Heating Zone` 标签的气候{% term entity %}的 `hvac_action` 属性被设置为 `heating`，这个模板就返回 `True`。把它放进一个带有 `device_class: heat` 的模板二进制传感器中，你就得到了一个锅炉需求信号。再把它添加为模板触发器，你就可以在恰好需要供暖时打开锅炉。

## 哪个实体最近发生了变化

当你有一组相似的传感器（门、运动、窗）时，你有时想知道哪一个最后处于活动状态。每个状态都记录着 `last_changed` 时间戳，因此你可以按它排序。

{% example %}
template: |
  {% set doors = states.binary_sensor
     | selectattr('attributes.device_class', 'eq', 'door')
     | list %}
  {% set latest = doors | max(attribute='last_changed') %}
  {{ latest.name }} changed {{ time_since(latest.last_changed) }} ago.
output: "Front door changed 3 minutes ago."
{% endexample %}

## 保持最后值（忽略间歇性掉线）

一个短暂变为 `unknown` 或 `unavailable` 的传感器可能会破坏你的自动化。基于触发器的模板传感器可以让你在掉线期间冻结数值，使下游的模板看到一个稳定的数字。

{% example %}
automation: |
  template:
    - triggers:
        - trigger: state
          entity_id: sensor.outdoor_temperature
          not_to:
            - unknown
            - unavailable
      sensor:
        - name: "Outdoor temperature (held)"
          unique_id: outdoor_temperature_held
          state: "{{ states('sensor.outdoor_temperature') }}"
          device_class: temperature
          state_class: measurement
          unit_of_measurement: "°C"
output: "22.5 (even when the original sensor briefly goes unavailable)"
{% endexample %}

触发器使用了 `not_to`，因此传感器只会在源报告真实值时更新。在两次更新之间，保持传感器会保留它上一次的值。如果你希望在长时间中断时收到通知，可以将它与针对原始传感器的长期报警配合使用。

## 锁存：保持某个条件，直到另一个条件将其清除

有时一个条件需要“锁存”：一旦变为真，它就保持为真，直到另一个条件将其清除。带滞回的供暖控制就是一个常见的例子。当温度降到 18° 以下时打开加热器，保持开启直到温度升到 20° 以上。

{% tip %}
对于供暖场景，[通用恒温器（Generic thermostat）](/home-assistant/integrations/generic_thermostat/)集成内置了滞回功能。对于通用的双阈值开关，请参见[阈值辅助元素（Threshold helper）](/home-assistant/integrations/threshold/)。
{% endtip %}

{% example %}
template: |
  {{
    states('sensor.temperature') | float(20) < 18
    or (this.state == 'on'
        and states('sensor.temperature') | float(20) < 20)
  }}
output: "True"
{% endexample %}

把它读出来就是：“如果温度低于 18，或者加热器已经开启且温度仍低于 20，则加热器开启”。把它放进一个模板二进制传感器中；`this.state` 引用会读取该二进制传感器自身之前的值，从而产生锁存行为。

## 遍历字典

字典来自 JSON 响应、实体属性、动作响应以及许多其他地方。使用 `.items()` 遍历字典：

{% example %}
template: |
  {% set data = {"temperature": 22.5, "humidity": 54, "pressure": 1013} %}
  {% for key, value in data.items() %}
    {{ key }}: {{ value }}
  {% endfor %}
output: |
  temperature: 22.5
  humidity: 54
  pressure: 1013
{% endexample %}

要列出一个实体的所有属性，请对它的 `attributes` 调用 `.items()`：

{% example %}
template: |
  {% for name, value in states.sensor.outdoor_temperature.attributes.items() %}
    {{ name }}: {{ value }}
  {% endfor %}
output: |
  unit_of_measurement: °C
  device_class: temperature
  friendly_name: Outdoor temperature
{% endexample %}

## 数据导航速查表

模板使用三种工具读取数据：点、方括号和迭代。以下是你经常会遇到的常见形式。

**用点访问属性：**

{% example %}
template: '{{ states.sensor.outdoor_temperature.state }}'
output: "22.5"
{% endexample %}

**用方括号访问字典键：**

{% example %}
template: |
  {% set data = {"temp": 22.5, "unit": "°C"} %}
  {{ data['temp'] }}{{ data['unit'] }}
output: "22.5°C"
{% endexample %}

**按位置访问列表项（从 0 开始）：**

{% example %}
template: |
  {% set sources = ["Spotify", "Bluetooth", "TV"] %}
  First: {{ sources[0] }}
  Last: {{ sources[-1] }}
output: |
  First: Spotify
  Last: TV
{% endexample %}

**嵌套访问：**

{% example %}
template: |
  {% set payload = {"sensor": {"readings": [22.5, 23.0, 22.8]}} %}
  First reading: {{ payload['sensor']['readings'][0] }}
  Via dots: {{ payload.sensor.readings[0] }}
output: |
  First reading: 22.5
  Via dots: 22.5
{% endexample %}

**字典列表（在动作响应中很常见）：**

{% example %}
template: |
  {% set events = [
    {"name": "Meeting", "start": "09:00"},
    {"name": "Lunch", "start": "12:00"}
  ] %}
  {% for event in events %}
    {{ event.start }}: {{ event.name }}
  {% endfor %}
output: |
  09:00: Meeting
  12:00: Lunch
{% endexample %}

当你不知道数据的结构时，可以在模板编辑器中将其通过 [`tojson`](/home-assistant/template-functions/tojson/) 管道输出。这会给你一个 JSON 视图，准确展示你正在处理的内容。

## 后续步骤

- 如果你需要更好地理解某个模式，请在[模板函数参考](/home-assistant/template-functions/)中查找其函数。
- 当模板不起作用时，请参见[模板调试](/home-assistant/docs/templating/debugging/)。

## 仍然遇到问题？

Home Assistant 社区乐于提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit](https://reddit.com/r/homeassistant) 上分享。论坛上有数千个适用于各种场景的社区模板。

{% tip %}
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗语言描述需求时，解释或修复模板。
{% endtip %}
