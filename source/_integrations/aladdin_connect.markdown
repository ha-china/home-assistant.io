---
description: 有关如何将 Genie Aladdin Connect 车库门开启器集成到 Home Assistant 以进行监控和控制的说明。
ha_release: 0.75
ha_domain: aladdin_connect
---

**Aladdin Connect** {% term integration %} 让你可以通过 Home Assistant 打开、关闭 Genie Aladdin Connect 车库门并检查其状态。它还会报告开启器备用电池的电量。

借助此集成，你可以在车库门一直未关时收到通知，或让它在每晚的设定时间自动关闭。

## 支持的设备

任何可与 **AladdinConnect** 应用配合使用的车库门开启器都应能与此集成配合使用。网络上的 Aladdin Connect 设备也可以通过 <abbr title="Dynamic Host Configuration Protocol">DHCP</abbr> 发现功能自动被发现。

## 前提条件

开始之前，你需要满足以下条件：

1. 有效的 [Home Assistant Link](https://www.nabucasa.com/) 订阅，因为此集成通过它进行身份验证。
2. 在手机上安装 **AladdinConnect** 应用并创建账户。
3. 将你的车库门开启器添加到应用中，并确认你可以打开和关闭它。

{% include integrations/config_flow.md %}

在设置过程中，你将被重定向以使用你的 Aladdin Connect 账户登录。在你授权 Home Assistant 后，你的车库门将被自动添加。无需配置其他参数。

## 支持的功能

### 实体

**Aladdin Connect** 集成提供以下实体。

#### 遮盖

- **车库门**
  - **描述**：你的车库门。你可以打开和关闭它，它会报告其当前状态：打开、正在打开、关闭或正在关闭。
  - **设备类别**：车库

#### 传感器

- **电池电量**
  - **描述**：开启器备用电池的电量，以百分比表示。可用于了解电池何时需要更换。
  - **实体类别**：诊断
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。要使用此传感器，请从实体的设置中手动启用它。


## 示例

### 车库门未关时发送通知

如果有人让车库门保持打开超过 10 分钟，此自动化会向你的手机发送通知。

{% details "示例 YAML 配置" %}


```yaml
alias: "Notify when garage left open"
description: >
  Send a notification if the garage door stays open
  for more than 10 minutes.
triggers:
  - trigger: state
    entity_id: cover.garage_door
    to: "open"
    for:
      minutes: 10
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Garage door open"
      message: "The garage door has been open for 10 minutes."
```

{% enddetails %}

### 夜间关闭车库门

如果车库门恰好处于打开状态，此自动化会在晚上 10 点自动关闭车库门。

{% details "示例 YAML 配置" %}


```yaml
alias: "Close garage door at night"
description: >
  Close the garage door at 10 PM if it is still open.
triggers:
  - trigger: time
    at: "22:00:00"
conditions:
  - condition: state
    entity_id: cover.garage_door
    state: "open"
actions:
  - action: cover.close_cover
    target:
      entity_id: cover.garage_door
```

{% enddetails %}

## 数据更新

门状态和电池电量通过 {% term polling %} Aladdin Connect 云服务每 15 秒更新一次。所有通信均通过云 API 进行。没有本地或基于推送的选项。

## 已知限制

- 只有你 Aladdin Connect 账户拥有的门才可用。不支持你的账户被授予共享访问权限的门。
- 没有位置控制。你可以打开或关闭门，但无法将其停在特定位置。
- 所有通信均通过云进行。没有本地或基于 LAN 的控制，因此如果你的互联网连接中断，集成将停止工作。
- 身份验证需要 Home Assistant Link 订阅。
 

## 故障排除

### 设置失败并显示“cloud not enabled”

此错误表示 Home Assistant Link 未激活。前往 {% my link title="**设置** > **Home Assistant Link**" %} 并确认你拥有有效的 [Home Assistant Link](https://www.nabucasa.com/) 订阅。

### OAuth 登录失败或超时

检查你的互联网连接并重试。如果问题持续出现，请打开手机上的 **AladdinConnect** 应用，退出登录后重新登录，以确认你的凭据仍然有效。

### 设置后门未显示

只有你拥有的门才会出现在 Home Assistant 中。不支持共享的门。打开 **AladdinConnect** 应用，检查缺失的门是否列在你自己的账户下，而不是共享部分下。

### 设备变为不可用

当车库门实体无法连接到 Aladdin Connect 云服务时，它会显示为不可用。请先检查你的互联网连接。然后打开 **AladdinConnect** 应用，看看是否仍能从那里控制门。如果应用也无法连接，则 Aladdin Connect 服务可能已宕机。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
