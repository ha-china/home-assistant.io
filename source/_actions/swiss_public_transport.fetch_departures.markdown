---
title: "获取发车信息"
action: swiss_public_transport.fetch_departures
domain: swiss_public_transport
response: required
description: "从瑞士公共交通站点信息板获取即将发车的列表。"
---

使用此操作可以从您的某个瑞士公共交通站点信息板（stationboard）获取即将发车的列表。站点信息板是您通过 **Departures from a station** 设置的条目。此操作会返回其站点的下一班车次，如果您设置了 **Stops at** 站点，则只返回匹配这些站点的车次。

例如，您可以在仪表盘上显示超过下三班的发车信息，或者在通知中发送下一班车次。

{% include actions/ui_header.md %}

要从自动化或脚本中获取发车信息：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Swiss public transport: Fetch departures**。
6. 选择站点信息板作为要获取发车信息的 **Instance**。可选地，为返回的发车数量设置一个 **Limit**。在 **Response variable** 字段中，输入一个名称来存储发车信息，例如 `departures`。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Instance:
  description: 要获取发车信息的瑞士公共交通站点信息板。
  required: true
Limit:
  description: 要获取的发车数量。默认为 3。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `swiss_public_transport.fetch_departures`。一个基本示例如下：

{% example %}
action: |
  action: swiss_public_transport.fetch_departures
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    limit: 3
  response_variable: departures
{% endexample %}

这会为所选站点信息板获取下三班的发车信息。将 `YOUR_CONFIG_ENTRY_ID` 替换为您的站点信息板的 ID。如果您将示例粘贴到可视化编辑器中，也可以在 **Instance** 下选择站点信息板。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要获取发车信息的瑞士公共交通站点信息板。
  required: true
  type: string
limit:
  description: >
    要获取的发车数量，介于 1 到 15 之间。默认为 3。
  required: false
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此操作返回一个 `departures` 列表。每条发车信息包含以下内容：

- `departure`：发车时间。
- `delay`：发车延误时间，单位为分钟。
- `platform`：发车的站台或站点。
- `line`：发车线路名称。
- `destination`：终点站名称。

## 温馨提示

- 当您不设置数量限制时，此操作会返回三班发车信息。
- 此操作仅适用于站点信息板。如需查询两个站点之间的连接，请改用 [Fetch connections](/home-assistant/actions/swiss_public_transport.fetch_connections/)。
- 如果站点信息板设置了 **Stops at** 站点，且该站点非常繁忙，此操作返回的发车数量可能少于限制值。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：出门前发送下一班车次

每天早上以通知的形式获取您所在站点的下五班车次，以便您知道何时出门。

- **Trigger**：Time：在 07:00
- **Action**：Fetch departures
  - **Instance**：您的站点信息板
  - **Limit**：5
  - **Response variable**：`stationboard`
- **Action**：Send a notification message
  - **Target**：My Device（`notify.my_device`）
  - **Message**：一个列出每班车次的时间、线路和目的地的模板。可从 YAML 示例中复制。

{% details "YAML example for sending the next departures in the morning" %}

粘贴示例后，在 **Instance** 下选择您的站点信息板，以替换 `YOUR_CONFIG_ENTRY_ID`。

{% example %}
automation: |
  alias: "Send the next departures in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: swiss_public_transport.fetch_departures
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
        limit: 5
      response_variable: stationboard
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% for departure in stationboard.departures %}
          {{ as_timestamp(departure.departure) | timestamp_custom('%H:%M') }}
          {{ departure.line }} to {{ departure.destination }}.
          {% endfor %}
{% endexample %}

{% enddetails %}

### 自动化：下班离开时发送下一班车次

当您离开时，立即获取您工作地点附近站点的下一班车次。此示例使用该站点的站点信息板以及一个名为 **Work** 的地理区域（zone）。

- **Trigger**：Person leaves a zone
  - **Target**：您的 person（`person.me`）
  - **Zone**：Work（`zone.work`）
- **Action**：Fetch departures
  - **Instance**：您的站点信息板
  - **Limit**：3
  - **Response variable**：`stationboard`
- **Action**：Send a notification message
  - **Target**：My Device（`notify.my_device`）
  - **Message**：一个列出每班车次的时间、线路和目的地的模板。可从 YAML 示例中复制。

{% details "YAML example for sending the next departures when you leave work" %}

粘贴示例后，在 **Instance** 下选择您的站点信息板，以替换 `YOUR_CONFIG_ENTRY_ID`。

{% example %}
automation: |
  alias: "Send the next departures when leaving work"
  triggers:
    - trigger: zone
      entity_id: person.me
      zone: zone.work
      event: leave
  actions:
    - action: swiss_public_transport.fetch_departures
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
        limit: 3
      response_variable: stationboard
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% for departure in stationboard.departures %}
          {{ as_timestamp(departure.departure) | timestamp_custom('%H:%M') }}
          {{ departure.line }} to {{ departure.destination }}.
          {% endfor %}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
