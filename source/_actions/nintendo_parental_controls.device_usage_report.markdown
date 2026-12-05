---
title: "获取设备使用报告"
action: nintendo_parental_controls.device_usage_report
domain: nintendo_parental_controls
response: required
description: "获取设备今日的应用使用详情。"
---

**Nintendo Switch 家长控制：获取设备使用报告**动作会检索指定 Nintendo Switch 设备上今天使用过哪些 Nintendo 应用的详细信息。

此动作返回的响应数据包含设备上每位玩家的应用使用情况明细。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域、实体或标签。而是通过**设备**选项选择要获取报告的 Nintendo Switch。

{% include actions/ui_header.md %}

要在自动化或脚本中获取设备使用报告：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch 家长控制：获取设备使用报告**。
6. 选择**设备**。
7. 在**响应变量**字段中，输入一个名称来存储结果，例如 `usage_report`。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要获取使用详情的设备 ID。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nintendo_parental_controls.device_usage_report`。由于此动作会返回数据，需要提供一个 `response_variable` 来捕获输出：

{% example %}
action: |
  action: nintendo_parental_controls.device_usage_report
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
  response_variable: usage_report
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要获取使用详情的设备 ID。
  required: true
  type: string
{% endoptions_yaml %}

### 响应数据

{% include actions/response.md %}

此动作返回一个字典，将设备上每位玩家的昵称映射到今天玩过的应用列表：

```json
{
  "Player 1": [
    {
      "name": "Super Mario Odyssey",
      "playing_time": 45,
      "image": "https://example.com/image.png",
      "whitelisted": true
    }
  ]
}
```

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：发送每日使用报告通知

此自动化每天晚上 20:00 运行，获取设备使用报告，并发送通知。

- 触发器：时间为 20:00
- 动作：
  - 将设备使用报告获取到 `report` 中
  - 使用结果发送通知

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Daily Nintendo Switch usage report"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: nintendo_parental_controls.device_usage_report
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
      response_variable: report
    - action: notify.notify
      data:
        title: "Daily Switch Usage"
        message: >
          Device report retrieved for {{ report.keys() | list }}.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
