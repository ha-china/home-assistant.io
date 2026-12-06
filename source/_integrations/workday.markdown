---
description: 根据您的工作日和所在国家的公共假期，检查今天或您选择的某一天是否为工作日。
ha_release: 0.41
ha_domain: workday
---

**Workday** {% term integration %} 用于指示某一天是否为工作日。默认情况下，它检查今天。通过**偏移量（Offset）**选项，它可以改为检查更晚或更早的一天，例如明天。

它允许指定一周中的哪些天算作工作日，并使用 Python 模块 [holidays 库](https://pypi.org/project/holidays/)来纳入特定地区的公共假期信息。

这可用于创建在工作日和非工作日执行不同操作的每日自动化。例如，如果是工作日，您可以让卧室灯在早上 7 点（柔和地）亮起，而如果是非工作日则等到 11 点。

`workday` {% term integration %} 还提供了一个 {% term calendar %} 实体，可用于查看即将到来的工作日。

## 配置

请查看[国家列表](https://github.com/vacanza/holidays#available-countries)，了解每个国家可用的次级区划（subdivision，例如省、州和地区）。

{% include integrations/config_flow.md %}

**自定义假期**和**国家设置**部分是折叠的。选择一个部分将其展开。仅当所选国家有设置时，才会显示**国家设置**部分。

{% configuration_basic %}
Country:
  description: 您想使用其公共假期的国家。留空则以空的假期集合开始。
Days to include:
  description: 算作工作日的星期几。默认为周一至周五。
Days to exclude:
  description: 不算作工作日的日子。默认为周六、周日和**假期（Holidays）**。请参阅下方关于**假期（Holidays）**关键字的重要信息。
Offset:
  description: 偏移被检查日期的天数。默认值 `0` 检查今天。输入 `1` 可检查明天是否为工作日，例如用于为第二天做准备的晚间自动化。您可以输入 -10 到 10 之间的值。
Add holidays:
  description: 输入格式为 `YYYY-MM-DD` 的日期或格式为 `YYYY-MM-DD,YYYY-MM-DD` 的日期范围，将其添加为假期。位于**自定义假期**下。
Remove holidays:
  description: 输入格式为 `YYYY-MM-DD` 的日期、格式为 `YYYY-MM-DD,YYYY-MM-DD` 的日期范围，或假期名称的一部分（例如，`christmas` 可匹配 `Christmas Day`），将其从假期列表中移除。位于**自定义假期**下。
Language for named holidays:
  description: 假期名称的语言。用于匹配您在**移除假期**（位于**自定义假期**下）中输入的名称。位于**国家设置**下。
Subdivision of country:
  description: 所选国家的次级区划（如有或需要）。位于**国家设置**下。
  required: false
Additional category as holiday:
  description: 要包含的其他假期类别。请在 [holidays 库网页](https://pypi.org/project/holidays/)上查看每个国家支持的类别。位于**国家设置**下。
Include Sundays as holidays:
  description: 将所有周日添加到该国家的假期中。仅对支持该功能的国家显示，例如瑞典和挪威。默认关闭。位于**国家设置**下。
Mark estimated Islamic holidays:
  description: 在日期为估算值的伊斯兰假期名称中添加“estimated”（估算）。仅对支持该功能的国家显示。默认值取决于国家。位于**国家设置**下。
Mark estimated Hindu holidays:
  description: 在日期为估算值的印度教假期名称中添加“estimated”（估算）。仅对支持该功能的国家显示，例如不丹。默认开启。位于**国家设置**下。
{% endconfiguration_basic %}

{% important %}
**假期（Holidays）**关键字代表从 holidays 库导入的假期列表，以及在**添加假期**配置选项中添加的假期。当您在配置选项**要排除的日子**中选择**假期（Holidays）**时，假期列表中的日子将从工作日列表中排除。这意味着如果某个假期落在定义为工作日的星期几上，那一天就不算作工作日（工作日传感器的状态将为**关闭（Off）**）。
{% endimportant %}

{% include integrations/option_flow.md %}

这些选项与您在配置期间设置的选项相同，只是**国家**无法更改。要使用其他国家，请添加另一个 Workday 条目。更改选项后，集成会重新加载。

## 实体

Workday 集成提供以下实体。

### 二进制传感器

当被检查的日子是工作日时，二进制传感器为**开启（On）**，否则为**关闭（Off）**。被检查的日子是今天加上您在**偏移量**中设置的天数。该传感器在午夜更新。

二进制传感器具有以下属性：

- `workdays`：您在**要包含的日子**中设置的星期几。
- `excludes`：您在**要排除的日子**中设置的日子。
- `days_offset`：您在**偏移量**中设置的天数。

### 日历

日历将今年和明年的每个工作日显示为全天事件。与二进制传感器一样，它会考虑**偏移量**：当**偏移量**为 `1` 时，某一天的事件表示下一天是工作日。

{% include integrations/actions.md %}

## Workday 自动化示例

### 自动化：在工作日打开加热器

此自动化在 08:00 打开加热器，但仅在工作日。

- **触发器**：时间：08:00
- **条件**：状态
  - **实体**：Workday 传感器
  - **状态**：On
- **动作**：打开开关
  - **目标**：加热器

{% details "YAML example for turning on the heater on workdays" %}

在此示例中，二进制传感器为 `binary_sensor.workday_sensor_us`。您的传感器的实体 ID 取决于您的 Workday 条目的名称。

{% example %}
automation: |
  alias: "Turn on heater on workdays"
  triggers:
    - trigger: time
      at: "08:00:00"
  conditions:
    - condition: state
      entity_id: binary_sensor.workday_sensor_us
      state: "on"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.heater
{% endexample %}

{% enddetails %}

## 数据获取与限制

数据完全从 [holidays 库](https://pypi.org/project/holidays/)离线加载，没有任何数据获取操作。

新创建的假期或其他配置选项完全基于 [holidays 库](https://pypi.org/project/holidays/)的发布版本。

## 故障排除

该集成完全依赖于 [holidays 库](https://pypi.org/project/holidays/)提供的信息。

如果您缺少某个假期，请查看 [holidays 仓库](https://github.com/vacanza/python-holidays)。
您所在国家的某些假期可能并非实际的官方假期，因此被归入需要单独选择的特殊类别。
缺失的假期或不正确的日期需要直接在 [holidays 仓库](https://github.com/vacanza/python-holidays)中提出。

## 移除集成

{% include integrations/remove_device_service.md %}
