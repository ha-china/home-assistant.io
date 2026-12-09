---
title: "获取降水预报"
action: environment_canada.get_precipitation_forecast
domain: environment_canada
response: required
description: "检索某个 Environment Canada 位置的降水预报序列。"
related_actions:
  - environment_canada.get_alerts
  - environment_canada.get_forecasts
  - environment_canada.set_radar_type
---

使用此动作获取你的某个 Environment Canada 位置的降水预报序列：一个覆盖近期过去和未来一小时左右的短间隔序列，以及一个覆盖未来最多两天的逐小时序列。结果用于构建你自己的降水图表，例如通过模板传感器或自定义卡片。

{% include actions/ui_header.md %}

要从自动化或脚本获取降水预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Environment Canada：获取降水预报**。
6. 选择要获取降水预报的 **Environment Canada 服务**，并设置你需要的任何选项。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `precipitation`。
8. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Environment Canada 服务:
  description: 要获取降水预报的 Environment Canada 位置。
  required: true
降水类型:
  description: 要报告的降水类型。为 auto、rain 或 snow 之一。默认为 auto，它会从雷达检测类型。
  required: false
过去分钟数:
  description: 短间隔序列向前追溯多远（分钟），从 0 到 180。默认为 60。
  required: false
未来分钟数:
  description: 短间隔序列向前延伸多远（分钟），从 0 到 72。默认为 72。
  required: false
逐小时序列小时数:
  description: 逐小时序列的长度（小时），从 0 到 48。零会禁用逐小时序列。默认为 24。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `environment_canada.get_precipitation_forecast`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: environment_canada.get_precipitation_forecast
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
  response_variable: precipitation
{% endexample %}

这会将所选位置的降水预报序列存储在 `precipitation` 中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要获取降水预报的 Environment Canada 位置。
  required: true
  type: string
precip_type:
  description: >
    要报告的降水类型。为 auto、rain 或 snow 之一。默认为 auto，
    它会从雷达检测类型。
  required: false
  type: string
past_minutes:
  description: >
    短间隔序列向前追溯多远（分钟），从 0 到 180。默认为 60。
  required: false
  type: integer
future_minutes:
  description: >
    短间隔序列向前延伸多远（分钟），从 0 到 72。默认为 72。
  required: false
  type: integer
hourly_hours:
  description: >
    逐小时序列的长度（小时），从 0 到 48。零会禁用逐小时序列。
    默认为 24。
  required: false
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含三个键：

- `nowcast`：一个短间隔降水率序列，将近期的雷达观测与接下来约一小时的雷达外推相结合。
- `hourly`：一个逐小时降水量、概率和类型序列，覆盖未来最多两天。
- `metadata`：该序列的归属和参考信息，例如最近一次雷达观测的时间戳。

每个 `nowcast` 条目都有一个 `timestamp` 字段，以及诸如 `rate`、`unit`、`precip_type` 和 `forecast` 等字段；对于外推条目，`forecast` 为 `true`，对于观测条目则为 `false`。每个 `hourly` 条目都有一个 `timestamp` 字段，以及诸如 `amount`、`probability`、`conditional_amount`、`expected_amount` 和 `precip_type` 等字段。

```yaml
nowcast:
  - timestamp: "2024-01-01T12:00:00+00:00"
    rate: 1.2391
    unit: mm/h
    precip_type: rain
    forecast: false
hourly:
  - timestamp: "2024-01-01T13:00:00+00:00"
    amount: 1.726
    probability: 57
    conditional_amount: 0.909
    expected_amount: 0.518
    precip_type: Rain
metadata:
  attribution: Data provided by Environment Canada
  timestamp: "2024-01-01T12:00:00+00:00"
```

## 注意事项

- 与本集成中的天气和雷达摄像头实体不同，此动作没有协调器作为后端：每次调用都会直接查询 Environment Canada，因此响应反映调用时最新可用的雷达和模型数据。
- 在几分钟内使用相同位置和选项重复调用时，可以复用非常近期的结果，而不会触发新的查询。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通知未来一小时的降雨

此自动化每 10 分钟检查一次短间隔序列，如果接下来一小时内有任何降水率大于零，就通过即将到来的降水率通知你，这样你无需查看应用就能知道即将开始下雨。

- **触发器**：时间模式（每 10 分钟）
- **动作**：Environment Canada：获取降水预报
  - **降水类型**：雨（rain）
  - **过去分钟数**：0
  - **未来分钟数**：60
- **条件**：模板
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for notifying about rain in the next hour" %}

{% example %}
automation: |
  alias: "Notify about rain in the next hour"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  actions:
    - action: environment_canada.get_precipitation_forecast
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
        precip_type: rain
        past_minutes: 0
        future_minutes: 60
      response_variable: precipitation
    - condition: template
      value_template: >
        {{ precipitation.nowcast | selectattr('rate', 'gt', 0) | list
        | count > 0 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Rain expected in the next hour: {{ precipitation.nowcast
          | map(attribute='rate') | list }}
{% endexample %}

{% enddetails %}

### 自动化：通知未来 24 小时内的降水

此自动化每天晚上运行，获取逐小时序列，并通知你预期的总量，以便你为第二天做计划。

- **触发器**：时间（21:00）
- **动作**：Environment Canada：获取降水预报
  - **Environment Canada 服务**：`YOUR_CONFIG_ENTRY_ID`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for notifying about precipitation in the next 24 hours" %}

{% example %}
automation: |
  alias: "Notify about precipitation in the next 24 hours"
  triggers:
    - trigger: time
      at: "21:00:00"
  actions:
    - action: environment_canada.get_precipitation_forecast
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
      response_variable: precipitation
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Expected precipitation over the next 24 hours: {{
          precipitation.hourly | sum(attribute='expected_amount')
          | round(1) }} mm.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
