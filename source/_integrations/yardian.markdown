---
description: 如何在 Home Assistant 中集成 Yardian 设备的说明。
ha_release: 2023.9
ha_domain: yardian
---

**Yardian** {% term integration %} 允许您控制 [Yardian 智能洒水控制器](https://yardian.com/products/yardian-pro-smart-sprinkler-controller/)。

目前 Home Assistant 支持以下平台：

- 开关（Switch）- 允许您查看区域（zone）的状态并进行控制。
- 二元传感器（Binary sensor）- 显示洒水状态以及待机和防冻诊断信息。提供按区域启用的诊断信息，但[默认为禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

{% include integrations/config_flow.md %}

在配置过程中，您需要手动设置 **Host** 和 **Access Token**。您可以在 [Yardian App](https://yardian.com/app/) 中找到它们。

![Yardian Host/Token Location](/home-assistant/images/integrations/yardian/yardian_config_flow.jpg)

## 支持的功能

**Yardian** 集成提供以下实体。

### 二元传感器

- **Watering running**：当某个区域正在灌溉时为 `on`。
- **Standby**：当控制器处于待机模式时为 `on`。
- **Freeze prevent**：当控制器启用防冻功能时开启。
- **Zone enabled**：如果某个区域已启用则为 `On`。这些实体默认为禁用状态，并按区域创建。

### 按钮

- **Stop all irrigation**：默认启用。按下此按钮实体会立即停止所有当前活跃的区域。
  
## 动作

{% include integrations/actions.md %}

## 故障排除

### 更新访问令牌

如果 Home Assistant 报告身份验证错误，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Yardian**，并按照重新身份验证提示操作。输入来自 [Yardian app](https://yardian.com/app/) 的当前访问令牌。

Home Assistant 会为同一控制器验证令牌，并保留您现有的设备、实体和设置。

如果您更改了访问令牌但没有出现提示，请重新加载 Yardian 集成以再次检查令牌。临时连接故障会自动重试，无需重新进行身份验证。

## 移除集成

要从 Home Assistant 中移除 Yardian，请删除其集成条目。您仍可以在 Yardian app 中继续使用您的控制器。

{% include integrations/remove_device_service.md %}
