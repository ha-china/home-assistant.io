---
title: "导航到 URL"
action: kiosker.navigate_url
domain: kiosker
description: "将您的 Kiosker 设备导航到指定的 URL。"
since: "2026.5"
related_actions:
  - kiosker.set_blackout
---

**Kiosker: Navigate to URL** 动作会在您的 Kiosker 设备上打开指定的网页。在自动化中使用它，可以根据时间、在家状态、传感器读数或任何其他触发器来显示页面。

{% include actions/ui_header.md %}

要在自动化或脚本中将 Kiosker 设备导航到某个 URL：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Kiosker: Navigate to URL**。
6. 在 **设备** 下，选择您的 Kiosker 设备。
7. 输入要导航到的 URL。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要导航的 Kiosker 设备。
  required: true
URL:
  description: 要在设备上打开的网址。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `kiosker.navigate_url`。一个基本示例如下：

{% example %}
action: |
  action: kiosker.navigate_url
  data:
    device_id: YOUR_DEVICE_ID
    url: "https://www.home-assistant.io"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要导航的 Kiosker 设备的 ID。
  required: true
  type: string
url:
  description: >
    要导航到的网址。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 如果此动作触发时屏幕保护程序处于活动状态，导航到 URL 不会自动将其关闭。
- 您可以导航到任何有效的 URL，包括 Home Assistant 实例上的本地页面。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：有人到家时显示欢迎屏幕

当家庭成员到家时，将走廊显示屏导航到个性化的欢迎页面。

- **触发器**：状态改变
  - **实体**：Jane person
  - **到**：Home
- **动作**：Kiosker: Navigate to URL
  - **设备**：走廊显示屏
  - **URL**：`https://homeassistant.local/lovelace/welcome`

{% details "到家时显示欢迎屏幕的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show welcome screen on arrival"
  triggers:
    - trigger: state
      entity_id: person.jane
      to: "home"
  actions:
    - action: kiosker.navigate_url
      data:
        device_id: YOUR_DEVICE_ID
        url: "https://homeassistant.local/lovelace/welcome"
{% endexample %}

{% enddetails %}

### 自动化：夜间返回主页仪表盘

晚上 10 点后，将您的自助终端导航回主页仪表盘，以便它每天早上始终显示正确的页面。

- **触发器**：时间：22:00
- **动作**：Kiosker: Navigate to URL
  - **设备**：客厅自助终端
  - **URL**：`https://homeassistant.local/lovelace/home`

{% details "夜间返回主页仪表盘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Return kiosk to home dashboard at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: kiosker.navigate_url
      data:
        device_id: YOUR_DEVICE_ID
        url: "https://homeassistant.local/lovelace/home"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
