---
description: 使用 Fuelprices.dk API 在 Home Assistant 中获取丹麦加油站的当前燃油价格。
ha_release: 2026.8
ha_domain: fuelprices_dk
related:
  - url: https://fuelprices.dk
    title: Fuelprices.dk
---

**Fuelprices.dk** {% term integration "integration 集成" %} 使用 [Fuelprices.dk API](https://fuelprices.dk) 作为来自丹麦燃油公司的燃油价格数据来源。

所有加油站数据和价格均由 [Fuelprices.dk](https://fuelprices.dk) 及各燃油公司提供。

## 目前支持的公司

要查看当前支持的公司列表，请参阅 [Fuelprices.dk Companies](https://fuelprices.dk/selskaber)。

## 前提条件

要设置该集成，您需要一个有效的 [Fuelprices.dk](https://fuelprices.dk) API 密钥。

1. 前往 [Fuelprices.dk](https://fuelprices.dk)。
2. 选择 **Registrering**。
3. 输入您的 `name` 和 `email address`。
4. 选择 **Opret bruger**。
5. 查看您的电子邮件并复制您的 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: 您在 Fuelprices.dk 注册邮件中收到的个人 API 密钥。
Select company:
  description: 选择一家燃油公司，以便在加油站列表中仅显示其加油站。
Select station:
  description: 选择您希望 Home Assistant 为其创建价格传感器的第一个加油站。
{% endconfiguration_basic %}

### 添加其他加油站

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Fuelprices.dk**。
3. 在集成页面上，选择 **Add station**。如果出现提示，请选择要将加油站添加到的条目。
4. 在 **Select company** 中，选择燃油公司并选择 **Submit**。
5. 在 **Select station** 中，选择要添加的加油站并选择 **Submit**。

## 支持的功能

### 传感器

对于您添加的每个加油站，Home Assistant 会自动为 Fuelprices.dk 报告的该加油站每种燃油产品创建一个价格传感器。

## 数据更新

该集成每小时{% term polling "polling 轮询" %}一次 [Fuelprices.dk](https://fuelprices.dk)。

该集成不会修改数值。Home Assistant 显示的数值与 [Fuelprices.dk](https://fuelprices.dk) 返回的数值完全一致。

## 已知限制

- 数据的可用性和新鲜度取决于 [Fuelprices.dk](https://fuelprices.dk) 及各燃油公司。
- 某些加油站可能不提供所有产品。

## 故障排除

- **API 密钥无效**：请确认您的 API 密钥正确且仍然有效。
- **无法连接**：请检查您的互联网连接，稍后再试。
- **超出速率限制**：请稍候再试。
- **缺少某产品的价格**：请确认所选加油站在 [Fuelprices.dk](https://fuelprices.dk) 上提供该产品。

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外步骤。

{% include integrations/remove_device_service.md %}
