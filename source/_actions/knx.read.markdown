---
title: "从 KNX 总线读取"
action: knx.read
domain: knx
response: optional
description: "向 KNX 总线发送 GroupValueRead 请求。"
related_actions:
  - knx.send
  - knx.event_register
  - knx.exposure_register
---

**KNX: 从 KNX 总线读取**动作会向一个或多个 KNX 组地址发送 GroupValueRead 请求。响应可以通过 [KNX telegram](/home-assistant/integrations/knx/#telegram-trigger) 触发器在自动化中使用，并在 KNX 实体中进行处理。

当你想主动向 KNX 设备询问其当前值时，这非常有用，例如在窗帘移动一段时间后刷新其位置，而不是等待设备自行上报。

该动作还可以将答案直接作为[响应数据](#response-data)返回。将其存储在响应变量中，即可在同一自动化或脚本的后续步骤中使用该值，而无需为该组地址设置实体或触发器。

要一次性为实体的所有状态地址发出 GroupValueRead 请求，可以改用 [Home Assistant: 更新实体](/home-assistant/integrations/homeassistant/#action-update-entity)动作。

{% include actions/ui_header.md %}

要在自动化或脚本中从 KNX 总线读取：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **KNX: 从 KNX 总线读取**。
6. 输入要读取的 **Group address**。
7. 可选地，在 **Response variable** 字段中输入一个用于存储答案的名称，例如 `knx_response`。响应数据仅在你读取单个组地址时可用。
8. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Group address:
  description: 要向其发送读取请求的组地址。提供列表可读取多个组地址。设置响应变量时，仅允许单个组地址。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `knx.read`。一个基本示例如下：

{% example %}
action: |
  action: knx.read
  data:
    address: "1/0/15"
{% endexample %}

这会向组地址 `1/0/15` 发送一个 GroupValueRead 请求。

要获取答案，请添加一个响应变量：

{% example %}
action: |
  action: knx.read
  data:
    address: "1/0/15"
  response_variable: knx_response
{% endexample %}

这会等待读取请求的答案并将其存储在 `knx_response` 中。

### YAML 中的选项

{% options_yaml %}
address:
  description: >
    要向其发送读取请求的组地址。列表可读取多个组地址。设置
    `response_variable` 时，仅允许单个组地址。
  required: true
  type: [string, list]
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

当你设置了 `response_variable` 时，该动作最多等待 2 秒以获取回答读取请求的 GroupValueResponse 或 GroupValueWrite 报文并返回它。响应数据仅适用于单个组地址。如果你提供组地址列表，该动作将因验证错误而失败。如果在超时时间内没有收到答案，该动作将失败并报错 `No response received for {address}`。

响应包含以下字段：

- `value`：解码后的值。它使用 KNX 面板中上传的 ETS 项目文件分配给该组地址的数据点类型（DPT）进行解码。如果项目未为该地址定义 DPT，或未上传项目文件，则此值为 `null`。
- `unit`：根据 DPT 得出的值的单位（如有）。
- `dpt_main`：主数据点类型编号。
- `dpt_sub`：子数据点类型编号。
- `dpt_name`：DPT 值类型名称。参见 [KNX 值类型](/home-assistant/integrations/knx/#value-types)。
- `payload`：原始报文有效载荷。DPT 1、2 和 3 产生一个整数。其他 DPT 产生一个 0-255 的整数列表，每个字节一个。
- `source`：应答设备的物理地址。
- `source_name`：该设备在你的 ETS 项目中的名称。未知时为空。

响应示例如下：

```yaml
value: 21.5
unit: "°C"
dpt_main: 9
dpt_sub: 1
dpt_name: temperature
payload: [12, 51]
source: "1.1.5"
source_name: "MDT Thermostat"
```

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：读取温度并发送通知

此脚本从 KNX 组地址读取当前温度，并在通知中发送解码后的值。该值使用上传的 ETS 项目文件中的 DPT 进行解码。

{% details "使用响应数据的 YAML 示例" %}

{% example %}
script: |
  alias: "Report living room temperature"
  sequence:
    - action: knx.read
      data:
        # Living room temperature group address
        address: "5/1/2"
      response_variable: knx_response
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The living room temperature is
          {{ knx_response.value }} {{ knx_response.unit }}.
{% endexample %}

{% enddetails %}

### 自动化：移动后更新窗帘位置

此自动化响应窗帘移动报文，并在短暂延迟后读取窗帘位置地址，以保持 Home Assistant 同步。

{% details "读取窗帘位置的 YAML 示例" %}

{% example %}
automation: |
  alias: "Update cover position"
  triggers:
    - trigger: knx.telegram
      # Cover move trigger
      destination: "0/4/20"
  actions:
    - delay: "0:0:10"
    - action: knx.read
      data:
        # Cover position address
        address: "0/4/21"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
