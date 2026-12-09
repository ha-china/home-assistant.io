---
description: 如何将 Bring! 待办清单与 Home Assistant 集成的说明。
ha_release: 2024.2
ha_domain: bring
related:
  - docs: /integrations/todo
    title: 待办清单集成文档
  - docs: /integrations/#to-do-list
    title: 待办清单集成列表
  - docs: /dashboards/todo-list/
    title: 待办清单卡片
  - url: https://www.getbring.com/
    title: Bring!
---

**Bring!** {% term integration %} 允许你将 [Bring!](https://www.getbring.com/) 购物清单与 Home Assistant 同步。

## 关于 Bring!  

**Bring!** 是一款杂货购物清单应用，允许用户创建共享清单，并与家人、伴侣或室友一起组织杂货购物。  

可通过 [Google Play for Android](https://play.google.com/store/apps/details?id=ch.publisheria.bring) 和 [App Store for iOS](https://apps.apple.com/app/id580669177) 以移动应用形式使用。**Bring!** 还在 [web.getbring.com](https://web.getbring.com) 提供网页版。  

## 如何使用此集成

- **自动通知**：当你的清单中添加了必需品，或物品数量达到设定值时，在手机上接收提醒。
- **基于事件的清单更新**：当家用电器耗材不足（例如洗碗机盐）或需要例行维护（例如洗衣机的筒清洁剂）时，自动将物品添加到购物清单。
- **语音控制**：使用 Home Assistant 的语音助手 [Assist](/home-assistant/voice_control/) 将物品添加到你的 **Bring!** 购物清单。
- **地理围栏**：当你靠近特定商店且需要取物品时，根据你的位置接收提醒。

## 先决条件

进行身份验证时，此集成需要你 **Bring!** 账户的 `email` 和 `password`。如果你没有账户，可以通过移动应用或网页版注册。

如果你使用 **Apple ID**、**Google Sign-in** 或 **Facebook Login** 注册，则需要创建一个密码才能使用此集成。

- 在移动端：打开 Bring! 应用，然后转到 **个人资料** > **更多设置** > **更改密码**。  
- 在网页端：访问 **设置** > **重置密码**，或直接前往 [重置密码](https://web.getbring.com/app/settings/resetpassword)。

之后你仍然可以使用现有的身份验证方式登录。

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
Email:
  description: "与你的 Bring! 账户关联的电子邮件地址。"
Password:
  description: "用于登录你的 Bring! 账户的密码。"
{% endconfiguration_basic %}

## 传感器

- **紧急**：显示购物清单中带有 **紧急** 徽章的物品数量。已完成物品不计入。
- **方便时**：显示标记为 **方便时** 徽章的物品数量。
- **仅折扣**：指示带有 **优惠** 徽章的物品数量。
- **区域和语言**：此传感器可用于诊断。如果一切设置正确，它将显示购物清单所选区域。如果显示 **未知**，则说明未在 **Bring!** 应用中正确设置区域。
- **清单访问权限**：指示购物清单是 **个人**（私有）还是 **共享**（可供他人访问）。

## 事件

- **活动：** 事件实体显示 Bring! 购物清单上的最近活动，包括活动类型和执行该活动的用户的个人资料图片。活动有三种类型：*添加物品*（用户将物品添加到清单时）、*移除物品*（用户移除物品时）和 *修改物品*（用户修改物品详情或数量时）。事件属性提供更多详细信息，包括添加、移除或修改的物品列表、用户名以及活动的准确时间。

{% include integrations/actions.md %}

## 自动化

使用这些 **Bring!** 自动化示例快速上手，每个示例都提供可直接使用的蓝图！

### 杂货购物提醒 🛒

当该去购买杂货时收到通知。当你的购物清单达到设定阈值或添加紧急物品时，会发送通知。

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/bring-grocery-shopping-reminder/843123" %}

{% details "Example YAML configuration" %}

```yaml
triggers:
  - trigger: numeric_state
    entity_id: todo.shopping_list
    above: 10
    id: shopping list too long
  - trigger: numeric_state
    entity_id: sensor.shopping_list_urgent
    above: 0
    id: shopping is urgent
actions:
  - choose:
      - conditions:
          - condition: trigger
            id: shopping list too long
        sequence:
          - action:
              - action: notify.notify
                data:
                  message: >-
                    The list is getting long, plan a trip to the grocery shop in
                    the next days
                  title: Shopping needed soon 🛒
      - conditions:
          - condition: trigger
            id: shopping is urgent
        sequence:
          - action:
              - action: notify.notify
                data:
                  title: 🚨 Time to go shopping! 🛒
                  message: Urgent groceries needed! Grab your shopping bag and go!
  - delay:
      hours: 1
mode: single
alias: "Bring!: Grocery shopping reminder 🛒"
description: "Get notified when it's time to go grocery shopping. A notification is sent when your shopping list reaches a set threshold or when urgent items are added."
```

{% enddetails %}

## 数据更新  

此集成通过每 90 秒 {% term polling %} **Bring!** 服务，或在 Home Assistant 中执行操作（例如添加物品）后立即同步你的清单。如果你希望降低更新频率，也可以定义 **自定义轮询间隔**——有关详细信息，请参阅 [定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。

## 已知限制

- 在 Home Assistant 中所做的更改会立即反映在 **Bring!** 应用中，而 Bring! 应用中的更改可能因轮询间隔而延迟最多 90 秒。
- 要在 Home Assistant 中添加或移除物品时，或由 `bring.send_message` 动作触发时，在 **Bring!** 应用中接收推送通知，建议在设置集成时使用专用账户（例如 `email:name+ha@example.com`）。

## 故障排除

**Bring!** 集成依赖有效的互联网连接来与 Bring! 通信。如果遇到问题，请确认你的网络连接稳定。此外，Bring! 服务本身也可能出现停机，无论是意外停机还是计划内维护。

- 已知 **502 - Bad Gateway** 错误（`aiohttp.client_exceptions.ClientResponseError: 502, message='Bad Gateway'`）偶尔会发生（每天 1–2 次），但通常是暂时的。集成会在 90 秒后自动重试，因此无需采取任何操作。

无论如何，在报告问题时，请启用 [调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，并在问题再次出现后立即再次停止调试日志记录（*调试日志文件将自动开始下载*）。此外，如果仍然可行，也请下载 [诊断](/home-assistant/integrations/diagnostics) 数据。如果你已收集调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

可以按照以下步骤移除此集成：

{% include integrations/remove_device_service.md %}
