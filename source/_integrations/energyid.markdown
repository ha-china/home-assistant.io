---
description: 将 EnergyID 集成到 Home Assistant 以将传感器数据发送到 EnergyID 平台的说明。
ha_domain: energyid
ha_release: 2025.12
---
**EnergyID** {% term integration %} 将你的 Home Assistant 连接到 [EnergyID](https://www.energyid.eu/)，这是一个用于能源监控和优化的云平台。
此集成会上传你的 Home Assistant 传感器数据，并为太阳能、电池、能源消耗等提供高级分析和性能跟踪。
它还可以接收 EnergyID 指令，并将每条指令公开为一个传感器，你可以在仪表盘和自动化中使用。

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

1. 添加集成后，输入你的 **Provisioning Key** 和 **Secret**。
    <p class='img'><img src='/images/integrations/energyid/image-2.png' alt="Screenshot of the EnergyID connection screen in Home Assistant, asking for Provisioning Key and Secret."/></p>
2. 如果这是你首次连接此 Home Assistant 实例，你将被引导至 EnergyID 网站。认领你的设备。此步骤会将你的 Home Assistant 实例关联到你的 EnergyID 账户中的特定记录（例如你的房屋）。
3. 认领设备后，设置会自动继续。
4. 可选：选择是否接收 EnergyID 指令。之后可以通过集成的选项更改此设置。更多信息，请参阅[接收指令](#receiving-directives)。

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

## 接收指令

EnergyID 记录可以被授予访问指令的权限，这些指令会告诉你何时是消耗电力的好时机或坏时机。

指令对你的装置意味着什么由其提供方决定。
在以指令为基础构建自动化之前，请先查看 EnergyID 中该指令的描述。

当选项中的 **Receive EnergyID directives** 启用时，为你的记录授权的每条指令都会被自动发现（包括之后授予的指令），并公开为一个传感器。

传感器状态是五种时机之一：

- 非常糟糕的时机
- 糟糕的时机
- 中性
- 良好时机
- 非常良好的时机

`next_change` 和 `next_state` 属性会告诉你信号下一次何时变化以及变化为什么，这使它们成为便捷的自动化触发器。
传感器会在预定时间改变状态，而无需等待来自 EnergyID 的下一次更新。
当计划的最后一个时段处于活动状态时，`next_change` 是该时段结束的时刻，而 `next_state` 为空。

{% include integrations/option_flow.md %}

{% configuration_basic %}
Receive EnergyID directives:
  description: 启用后，会为此记录可能访问的每条指令创建一个实体。禁用可再次移除这些指令实体。
{% endconfiguration_basic %}

## EnergyID 自动化示例

指令传感器每天会改变几次状态。你可以利用这些变化，在你的能源社区需要时运行电器。

{% include docs/paste_yaml_tip.md %}

### 自动化：在非常良好的时机运行洗碗机

当规划器变为非常良好的时机时启动洗碗机。

- **触发器**：状态
  - **实体**：My home Energy planner
  - **变为**：非常良好的时机
- **动作**：打开开关
  - **目标**：洗碗机

{% details "YAML example for running the dishwasher at a very good moment" %}

{% example %}
automation: |
  alias: "Run the dishwasher at a very good moment"
  triggers:
    - trigger: state
      entity_id: sensor.my_home_energy_planner
      to: very_good_moment
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
{% endexample %}

{% enddetails %}

## 数据更新

传出测量数据使用基于推送的机制并采用批处理：

- 它监听已映射传感器上的 {% term state %} 变化。
- 当传感器的值发生变化时，新值和时间戳会被排队。
- 排队的数据会自动分批发送到 EnergyID。上传间隔由从 EnergyID 接收的策略决定（通常每 60 秒一次）。

这比传统的 {% term polling %} 更高效，因为它仅在出现新更新时才发送数据。

传入指令每 5 分钟通过 {% term polling polled %} 获取一次。

## 已知限制

- 指令访问权限在 EnergyID 中授予。集成仅接收你的记录已可用的指令，无法请求新的指令。
- 指令计划每 5 分钟轮询一次，因此在 EnergyID 中所做的更改最多可能需要 5 分钟才会出现在 Home Assistant 中。

## 使用场景

1. 将 Home Assistant 中的任何数据发送到 EnergyID，用于长期存储/绘图和详细分析。
2. 使用 EnergyID 的功能将你的能源使用情况与来自相似家庭的匿名数据进行比较，并生成详细报告。
3. 可找到更多 [EnergyID 的优势](https://help.energyid.eu/en/using-energyid/getting-started-with-energyid/)以及简要介绍。

## 故障排除

如果你在使用 EnergyID 集成时遇到问题，请尝试以下常规故障排除步骤：

### 数据未出现在 EnergyID 中

1. 验证你 Home Assistant 中关联的实体确实在更新，而不只是静止或过期的。并非所有实体都会频繁发送变化。
2. 确保你的实体在集成设置中已正确映射。
3. 尝试重新加载 EnergyID 集成，甚至尝试重新加载未在 EnergyID 中更新数据的实体所属的集成。
4. 务必检查 Home Assistant 日志中是否有任何错误或问题，或为集成开启调试以获取有关其工作情况的更多信息。{% my logs title="**Settings > System > Logs**" %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
