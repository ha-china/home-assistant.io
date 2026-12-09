---
description: 将 EnergyID 集成到 Home Assistant 以将传感器数据发送到 EnergyID 平台的说明。
ha_domain: energyid
ha_release: 2025.12
---

**EnergyID** {% term integration %} 将你的 Home Assistant 连接到 [EnergyID](https://www.energyid.eu/)——一个用于能源监测和优化的云平台。此集成会上传你的 Home Assistant 传感器数据，并为太阳能、电池、能耗等提供高级分析和性能跟踪。

## 先决条件

1. 一个有效的 [EnergyID](https://www.energyid.eu/) 账户。

2. 从你的 EnergyID 门户生成的 **Provisioning Key**（预配密钥）和 **Provisioning Secret**（预配密钥密码）。这些凭据允许 Home Assistant 安全地连接到你的账户。

- 有关详细说明，请参阅[官方 EnergyID Home Assistant 文档](https://help.energyid.eu/en/apps/home-assistant/)。


{% include integrations/config_flow.md %}

在设置过程中，系统会提示你输入以下信息：

{% configuration_basic %}
Provisioning Key:
  description: 从你的 EnergyID 门户获取的 Provisioning Key。

Provisioning Secret:
  description: 与你的密钥关联的 Provisioning Secret，从你的 EnergyID 门户获取。
{% endconfiguration_basic %}

### 初始设置步骤

1. 添加集成后，系统会首先要求你输入 **Provisioning Key** 和 **Secret**。
    <p class='img'><img src='/home-assistant/images/integrations/energyid/image-2.png' alt="Home Assistant 中 EnergyID 连接界面的截图，要求输入 Provisioning Key 和 Secret。"/></p>
2. 如果这是你首次连接此 Home Assistant 实例，你将被引导至 EnergyID 网站来**认领**你的设备。此步骤会将你的 Home Assistant 实例链接到你 EnergyID 账户中的特定记录（例如，你的房屋）。
3. 认领后，设置将自动完成。

## 管理传感器映射

初始设置完成后，你可以管理哪些 Home Assistant 传感器向 EnergyID 发送数据。

1. 前往 {% my integrations title="**Settings > Devices & services**" %}。
2. 找到 EnergyID 集成并选择 **Configure**。

在这里，你可以添加新的传感器映射。添加映射时，系统会要求你提供以下信息：

{% configuration_basic %}
Home Assistant sensor:
  description: 从你的 Home Assistant 实例中选择要发送其数据的传感器实体。列表会自动筛选以建议合适的数值传感器。
{% endconfiguration_basic %}

<p class='img'><img src='/home-assistant/images/integrations/energyid/image-1.png' alt="Home Assistant 中 EnergyID 配置界面的截图，显示添加和管理传感器映射的选项。"/></p>

当你选择一个传感器时，其 `object_id`（实体 ID 中点之后的部分）将用作 **EnergyID Metric Key**（指标键）。例如，映射 `sensor.total_active_power` 将以键 `total_active_power` 向 EnergyID 发送数据。

## 数据更新

EnergyID 集成使用带批处理机制的推送式机制：

- 它监听已映射传感器上的 {% term state %} 变化。
- 当传感器的值发生变化时，新值和时​​间戳会被排队。
- 排队的数据会自动分批发送到 EnergyID。上传间隔由从 EnergyID 接收的策略决定（通常每 60 秒一次）。

这比传统的 {% term polling %} 更高效，因为它仅在出现新更新时才发送数据。

## 使用场景

1. 将 Home Assistant 中的任何数据发送到 EnergyID，用于长期存储/绘图和详细分析。
2. 使用 EnergyID 的功能将你的能源使用情况与来自相似家庭的匿名数据进行比较，并生成详细报告。
3. 可找到更多 [EnergyID 的优势](https://help.energyid.eu/en/using-energyid/getting-started-with-energyid/)以及简要介绍。

## 故障排除

如果你在使用 EnergyID 集成时遇到问题，请尝试以下常规故障排除步骤：

### 数据未出现在 EnergyID 中

1. 验证你 Home Assistant 中关联的实体是否确实在更新，而不仅仅是静止或陈旧的。并非所有实体都会频繁发送变化。
2. 确保你的实体在集成设置中正确映射。
3. 尝试重新加载 EnergyID 集成，甚至尝试重新加载未在 EnergyID 中更新数据的实体所属的集成。
4. 务必检查 Home Assistant 日志以了解任何错误或问题，或为集成开启调试以获取有关其工作情况的更多信息。{% my logs title="**Settings > System > Logs**" %}
