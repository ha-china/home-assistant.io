---
description: 将 EnergyID 集成到 Home Assistant 以将传感器数据发送到 EnergyID 平台的说明。
ha_domain: energyid
ha_release: 2025.12
---

The **EnergyID** {% term integration %} connects your Home Assistant to [EnergyID](https://www.energyid.eu/), a cloud platform for energy monitoring and optimization.
This integration uploads your Home Assistant sensor data and provides advanced analytics and performance tracking for solar, battery, energy consumption, and more.
It can also receive EnergyID directives and exposes each one as a sensor you can use in dashboards and automations.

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

1. After adding the integration, enter your **Provisioning Key** and **Secret**.
    <p class='img'><img src='/images/integrations/energyid/image-2.png' alt="Screenshot of the EnergyID connection screen in Home Assistant, asking for Provisioning Key and Secret."/></p>
2. If this is the first time you are connecting this Home Assistant instance, you are directed to the EnergyID website. Claim your device. This step links your Home Assistant instance to a specific record (such as your house) in your EnergyID account.
3. After your device is claimed, the setup continues automatically.
4. Optional: Select whether to receive EnergyID directives. This can be changed later through the integration's options. For more, see [receiving directives](#receiving-directives).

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

## Receiving directives

EnergyID records can be granted access to directives that tell you when it is a good or bad moment to consume electricity.

What a directive means for your installation is decided by its provider.
Check the directive's description in EnergyID before you base an automation on it.

When **Receive EnergyID directives** is enabled in the options, every directive authorized for your record is discovered automatically, including directives granted later, and exposed as a sensor.

The sensor state is one of five moments:

- Very bad moment
- Bad moment
- Neutral
- Good moment
- Very good moment

The `next_change` and `next_state` attributes tell you when the signal will change next and to what, which makes them convenient automation triggers.
The sensor changes state at the scheduled time without waiting for the next update from EnergyID.
When the last slot of the schedule is active, `next_change` is the moment that slot ends and `next_state` is empty.

{% include integrations/option_flow.md %}

{% configuration_basic %}
Receive EnergyID directives:
  description: When enabled, an entity is created for every directive this record may access. Disable to remove the directive entities again.
{% endconfiguration_basic %}

## EnergyID automation examples

A directive sensor changes state a few times a day. You can use those changes to run appliances when your energy community asks for it.

{% include docs/paste_yaml_tip.md %}

### Automation: Run the dishwasher at a very good moment

Start the dishwasher when the planner turns to a very good moment.

- **Trigger**: State
  - **Entity**: My home Energy planner
  - **To**: Very good moment
- **Action**: Turn on switch
  - **Target**: Dishwasher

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

## Data updates

Outgoing measurements use a push-based mechanism with batching:

- 它监听已映射传感器上的 {% term state %} 变化。
- 当传感器的值发生变化时，新值和时​​间戳会被排队。
- 排队的数据会自动分批发送到 EnergyID。上传间隔由从 EnergyID 接收的策略决定（通常每 60 秒一次）。

这比传统的 {% term polling %} 更高效，因为它仅在出现新更新时才发送数据。

Incoming directives are {% term polling polled %} every 5 minutes.

## Known limitations

- Directive access is granted in EnergyID. The integration only receives the directives already available to your record and cannot request new ones.
- Directive schedules are polled every 5 minutes, so a change made in EnergyID can take up to 5 minutes to appear in Home Assistant.

## Use cases

1. 将 Home Assistant 中的任何数据发送到 EnergyID，用于长期存储/绘图和详细分析。
2. 使用 EnergyID 的功能将你的能源使用情况与来自相似家庭的匿名数据进行比较，并生成详细报告。
3. 可找到更多 [EnergyID 的优势](https://help.energyid.eu/en/using-energyid/getting-started-with-energyid/)以及简要介绍。

## 故障排除

如果你在使用 EnergyID 集成时遇到问题，请尝试以下常规故障排除步骤：

### 数据未出现在 EnergyID 中

1. Verify that the linked entities from your Home Assistant are actually being updated and are not just stationary or stale. Not all entities send out changes frequently.
2. Make sure that your entities are correctly mapped in the integration settings.
3. Try reloading the EnergyID integration or even try reloading the integration of the entity which is not updating data in EnergyID
4. Be sure to check Home Assistant logs for any errors or issues, or turn on debugging for the integration to receive more info on its workings.{% my logs title="**Settings > System > Logs**" %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
