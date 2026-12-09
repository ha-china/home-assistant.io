---
title: "停止"
building_block: stop
category: decisions
description: "停止自动化或脚本，可选地返回响应或作为错误停止。"
related_building_blocks:
  - condition
  - if
---

**停止**构建模块会停止自动化或脚本。后续步骤不会运行。可以使用它提前结束一次运行，例如在 **If-then** 中当某些情况不符合预期时。脚本也可以使用它来返回响应。

## 在用户界面中使用此构建模块

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请前往 **脚本** 标签页并选择该脚本。
2. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
3. 选择 **模块**，然后选择 **停止**。
4. 可选：在 **停止原因** 中，输入运行停止的原因。该原因会显示在日志和[追踪](/home-assistant/docs/automation/testing/#traces)中。
5. 可选：要从脚本返回响应，在 **用作响应的变量名称** 中，输入保存响应的变量名称。
6. 可选：要将运行标记为失败，请开启 **因意外错误而停止**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Reason for stopping:
  description: 运行停止的原因。显示在日志和追踪中。
  required: false
The name of the variable to use as response:
  description: 保存脚本响应的变量。该变量必须包含键值映射。不能与 **因意外错误而停止** 一起使用。
  required: false
Stop because of an unexpected error:
  description: 如果开启，运行将被标记为失败。默认关闭。
  required: false
{% endoptions_ui %}

## 在 YAML 中使用此构建模块

在 YAML 中，使用 `stop` 并附带原因：

{% example %}
action: |
  stop: "Stop running the rest of the sequence"
{% endexample %}

要从脚本返回响应，添加 `response_variable` 并指定保存响应的变量名称：

{% example %}
action: |
  stop: "Stop running the rest of the sequence"
  response_variable: "my_response_variable"
{% endexample %}

要将运行标记为失败，添加 `error: true`：

{% example %}
action: |
  stop: "Well, that was unexpected!"
  error: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
stop:
  description: >
    运行停止的原因。显示在日志和追踪中。必须添加 `stop`，但原因可以留空，例如 `stop: ""`。
  required: true
  type: string
response_variable:
  description: 保存脚本响应的变量名称。该变量必须包含键值映射。不能与 `error` 组合使用。
  required: false
  type: string
error:
  description: 如果为 `true`，运行将被标记为失败。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 了解更多

- **停止** 会结束整个运行，而不仅仅是当前的构建模块。在 **并行运行** 中，已经启动的其他动作仍会完成。
- 如果只想在某个条件不成立时停止当前序列中的后续步骤，请改用[**条件**](/home-assistant/building-blocks/condition/)构建模块。
- 如果 **用作响应的变量名称** 中的变量不存在，运行将因错误而停止。

## 示例

### 脚本和自动化：从脚本返回室外温度

脚本 `get_outdoor_temperature` 将室外温度放入一个变量中，并通过 **停止** 返回它。自动化每天早上调用该脚本，在自己的变量中接收响应，并通过通知发送出去。

要接收响应，自动化必须直接调用脚本，即 `script.get_outdoor_temperature`。`script.turn_on` 动作不会等待脚本完成，也不会返回响应。详情请参阅[等待脚本完成](/home-assistant/docs/script/#waiting-for-a-script-to-complete)。

- **脚本**：获取室外温度
  - **动作**：定义变量
    - `result`：室外温度
  - **动作**：停止
    - **停止原因**：`Return the outdoor temperature`
    - **用作响应的变量名称**：`result`
- **自动化**：早晨温度
  - **触发器**：时间
    - **在时间**：`07:00`
  - **动作**：获取室外温度（该脚本）
    - **响应变量**：`weather`
  - **动作**：发送通知消息
    - **目标**：My Device（`notify.my_device`）
    - **消息**：`It's {{ weather.temperature }} °C outside.`

{% details "YAML example" %}

{% example %}
script: |
  get_outdoor_temperature:
    alias: "Get outdoor temperature"
    sequence:
      - variables:
          result:
            temperature: "{{ states('sensor.outdoor_temperature') }}"
      - stop: "Return the outdoor temperature"
        response_variable: result
{% endexample %}

{% example %}
automation: |
  alias: "Morning temperature"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: script.get_outdoor_temperature
      response_variable: weather
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "It's {{ weather.temperature }} °C outside."
{% endexample %}

{% enddetails %}
