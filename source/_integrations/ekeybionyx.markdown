---
description: 有关如何将 ekey bionyx 设备集成到 Home Assistant 的说明。
ha_release: '2025.10'
ha_domain: ekeybionyx
---

**ekey bionyx** {% term integration %} 允许 Home Assistant 接收来自你的 [ekey 指纹读取器](https://www.ekey.net) 的事件。

## 前提条件

- **ekey bionyx** 应用。
- 需要在应用中把 ekey 设备设置为 **plus 模式**。
- 需要在应用中启用 ekey bionyx 第三方 API。

![启用 ekey bionyx 第三方 API](/home-assistant/images/integrations/ekeybionyx/activate_third_party_api.png)

{% include integrations/config_flow.md %}

{% tip %}
设置 {% term integration %} 时，优先使用本地 IP 而不是域名，因为这样事件响应会更及时。
{% endtip %}

添加 {% term integration %} 后，打开 ekey 应用，并将事件分配给你想用作触发器的指纹。

## 支持的功能

**ekey bionyx** {% term integration %} 提供以下实体。

### 事件

设置期间定义的功能在 Home Assistant 中表示为事件。你可以将这些事件用作自动化中的触发器。

## 限制

- ekey {% term integration %} 每个 ekey 系统仅允许五个功能。
- 你不能将多个 Home Assistant 实例关联到同一个 ekey 系统。

## 移除集成

考虑到令牌的有效期有限，要干净地重置与 Home Assistant 的连接，你有两种选择：

- 在 Home Assistant 中删除 {% term integration %}，再次设置它（触发删除流程），然后在命名功能的步骤中止。
- 在 Home Assistant 中删除 {% term integration %}，然后在 ekey 应用中禁用并重新启用第三方 API（这会重置所有功能和 webhooks，即使在 Home Assistant 之外也是如此）。
