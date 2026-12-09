---
description: 将 Schlage WiFi 智能门锁集成到 Home Assistant 的说明。
ha_release: 2023.9
ha_domain: schlage
---

[Schlage] 是一家门锁制造商，其 Encode 系列智能呆锁和把手锁可直接连接到您的 WiFi 网络，无需单独的集线器或网桥。

**Schlage** {% term integration %} 通过 Schlage 的云 API 控制这些门锁。它会报告门锁状态、电池电量和键盘状态，并公开门锁的设置，以便从 Home Assistant 中进行更改。

将门锁接入 Home Assistant 后，您可以执行以下操作：

- 在就寝时间或最后一个人离家时锁上所有门。
- 当门锁卡住、电池电量不足，或因输入错误密码次数过多导致键盘被禁用时收到通知。
- 为访客或宠物看护人提供临时 PIN 码，在其停留结束后自动失效。

[Schlage]: https://www.schlage.com/

## 支持的设备

以下设备已知可与该集成（integration）配合使用：

- Schlage Encode Smart WiFi Deadbolt
- Schlage Encode Smart WiFi Lever
- Schlage Encode Plus Smart WiFi Deadbolt

其他您通过 Schlage Home 应用控制的 Schlage WiFi 门锁可能也可以使用，但尚未经过测试，可能不支持所有功能。

## 不支持的设备

以下设备不受该集成支持：

- Schlage Connect 门锁，它们使用 Z-Wave 而非 WiFi。请改用 [Z-Wave](/home-assistant/integrations/zwave_js/) 集成。
- 您通过 Schlage Breeze 应用控制的门锁，该应用使用不同的云服务。

## 前提条件

1. 在手机上安装 **Schlage Home** 应用并创建 Schlage 账户。
2. 在应用中将您的门锁添加到账户。

该集成使用您 Schlage 账户的电子邮件地址和密码登录。仅支持使用电子邮件地址和密码登录的账户。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "您的 Schlage 账户的电子邮件地址。"
Password:
  description: "您的 Schlage 账户的密码。"
{% endconfiguration_basic %}

## 支持的功能

**Schlage** 集成为每把门锁提供以下实体（entity）。

### 二进制传感器

- **Keypad disabled**：表示由于输入错误密码次数过多，键盘已被禁用。当门锁在其活动日志中记录了更新的事件时会再次关闭。

### 门锁

- **Lock**：锁定和解锁门锁，并显示其处于锁定、解锁还是卡住状态。该实体与门锁本身同名。`changed_by` 属性显示最后是什么更改了门锁状态，例如旋钮、键盘或移动设备。

### 选择器

- **Auto-lock time**：门锁在自动上锁前等待的时间。
  - **Options**：禁用，或某个延迟时间。可用的延迟时间取决于门锁型号，与 Schlage Home 应用中的选项一致。

### 传感器

- **Battery**：门锁的剩余电池电量，以百分比表示。

### 开关

- **1-touch locking**：开启后，您可以从外面按一下 Schlage 按钮即可锁门。
- **Keypress beep**：开启后，按键时门锁会发出提示音。

{% include integrations/actions.md %}

## Schlage 自动化示例

以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：门锁卡住时通知您

门锁卡住可能使您的门处于未上锁状态。在发生时立即向您的手机发送通知。

- **触发器**：门锁卡住
  - **目标**：前门门锁
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a jammed lock notification" %}

{% example %}
automation: |
  alias: "Notify when the front door lock jams"
  triggers:
    - trigger: lock.jammed
      target:
        entity_id: lock.front_door
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Front door lock jammed"
        message: "Check the front door. It may not be locked."
{% endexample %}

{% enddetails %}

### 自动化：键盘被禁用时通知您

当有人输入错误密码次数过多时，门锁会禁用其键盘。请立即了解情况，因为这可能意味着有人正试图闯入。

- **触发器**：状态：Keypad disabled 变为 on
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a disabled keypad notification" %}

{% example %}
automation: |
  alias: "Notify when the front door keypad is disabled"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door_keypad_disabled
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Front door keypad disabled"
        message: "Too many incorrect codes were entered."
{% endexample %}

{% enddetails %}

## 数据更新

**Schlage** 集成每 30 秒{% term polling "polling 轮询" %}一次 Schlage 的云 API 以获取门锁状态。当您从 Home Assistant 锁定或解锁后，它也会立即更新。通过其他方式（如键盘或旋钮）进行的更改可能需要长达 30 秒才会显示。

## 已知限制

- 该集成仅通过 Schlage 的云服务工作。当您的互联网连接或 Schlage 的服务中断时，您将无法从 Home Assistant 控制门锁。
- 在 Schlage Home 应用中从 WiFi 切换到蓝牙的门锁不再连接到云服务，因此 Home Assistant 无法控制它，并且可能显示过时的状态。
- 该集成可以创建永久 PIN 码和临时 PIN 码，但不支持按每周重复计划生效的 PIN 码。
- 不支持向账户添加新门锁、管理钥匙扣、定时上锁和固件更新。请改用 Schlage Home 应用。

## 故障排除

{% details "Can't sign in during setup" %}

### 症状："Invalid authentication"

设置该集成时，表单显示消息 "Invalid authentication"。

#### 描述

Schlage 未接受您输入的电子邮件地址和密码，或者您的账户不是使用电子邮件地址和密码登录的。

#### 解决方法

1. 在 **Username** 字段中，输入您 Schlage 账户的完整电子邮件地址。
2. 检查您能否使用相同的电子邮件地址和密码登录 Schlage Home 应用。不支持 Schlage Breeze 应用的账户。

{% enddetails %}

{% details "A lock is missing" %}

### 症状：Schlage Home 应用中的门锁未显示在 Home Assistant 中

设置成功，但您的门锁中有一把或多把缺失。

#### 描述

该集成仅查找通过 WiFi 连接到您 Schlage 账户的门锁。已添加到 Apple Home 的门锁可能不再通过 Schlage 的云服务可用。

#### 解决方法

1. 在 Schlage Home 应用中，检查该门锁是否已添加到您用于设置集成的账户，以及它是否已连接到 WiFi。
2. 如果该门锁已添加到 Apple Home，请将其从那里移除。

{% enddetails %}

{% details "A lock is unavailable" %}

### 症状：门锁的实体不可用

一把门锁的实体不可用，而您的其他门锁正常工作。

#### 描述

Schlage 的云服务报告该门锁未连接。

#### 解决方法

1. 在 Schlage Home 应用中，检查该门锁是否在线。
2. 检查门锁的电池电量，如有需要请更换电池。
3. 确保门锁在您的 WiFi 网络覆盖范围内。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
