---
title: "获取连接"
action: swiss_public_transport.fetch_connections
domain: swiss_public_transport
response: required
description: "从瑞士公共交通获取即将到来的连接列表。"
---

使用此动作可为您已配置的某个瑞士公共交通实例获取即将到来的连接列表。每个实例代表一个特定的起点和终点，因此该动作会返回该路线的下一次出发信息。

例如，您可以在仪表盘上读取下一班火车的出发时间，或通过通知发送它。

{% include actions/ui_header.md %}

要从自动化或脚本中获取连接：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Swiss public transport: Fetch connections**。
6. 选择要获取连接的 **实例**。可选地，设置返回连接数量的 **限制**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Instance:
  description: 要获取连接的瑞士公共交通实例。
  required: true
Limit:
  description: 要获取的连接数量。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `swiss_public_transport.fetch_connections`。一个基本示例如下：

{% example %}
action: |
  action: swiss_public_transport.fetch_connections
  data:
    config_entry_id: zurich_geneva
    limit: 3
  response_variable: connections
{% endexample %}

这将为所选实例获取接下来的三个连接。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要获取连接的瑞士公共交通实例。
  required: true
  type: string
limit:
  description: >
    要获取的连接数量，介于 1 到 15 之间。
  required: false
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

该动作返回一个 `connections` 列表。每个连接包含以下信息：

- `departure`：连接的出发时间。
- `duration`：行程时长，单位为秒。
- `platform`：连接出发的站台。
- `remaining_time`：距出发的剩余时间。
- `start`：起始站名称。
- `destination`：终点站名称。
- `train_number`：连接的车次编号。
- `transfers`：沿途换乘次数。
- `delay`：出发延误，单位为分钟。
- `line`：连接的线路名称。

## 其他须知

- 当您未设置限制时，该动作返回三个连接。
- 此动作仅适用于连接。如需车站时刻表，请改用 [Fetch departures](/home-assistant/actions/swiss_public_transport.fetch_departures/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
