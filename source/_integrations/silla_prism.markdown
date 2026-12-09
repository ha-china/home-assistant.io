---
description: 有关如何将 Silla Prism EV 壁挂充电桩与 Home Assistant 集成的说明。
ha_release: 2026.9
ha_domain: silla_prism
---

**Silla Prism** {% term integration %} 集成（integration）让您可以通过其原生 MQTT 协议，从 Home Assistant 监控和控制 [Silla Prism](https://silla.industries) 电动汽车壁挂充电桩。[Silla](https://silla.industries) 是一家意大利电动汽车充电设备制造商。

## 前提条件

此集成通过 MQTT 代理（broker）与 Prism 通信；充电桩本身充当 MQTT 客户端。在添加它之前，您需要：

1. 在 Home Assistant 中设置好带有代理的 [MQTT 集成](/home-assistant/integrations/mqtt/)。
2. 在 Prism 上启用 MQTT，并指向同一个代理。在 **Silla** 应用中设备的 MQTT 设置里进行配置，并记下 **基础主题**（默认值为 `prism`）。

基础主题可以在 Silla 应用中配置，因此不同安装之间可能有所不同。您在那里设置的值必须与 Home Assistant 使用的值一致。

{% include integrations/config_flow.md %}

当 Prism 重新连接到代理时，它会自行宣告，Home Assistant 会提供自动设置。自动发现仅在使用默认基础主题（`prism`）时有效，因为发现主题是固定的。如果您在 Silla 应用中更改了基础主题，请手动添加集成并输入该主题。

要使用多个 Prism，请在 Silla 应用中为每个设备设置各自的基础主题，然后分别添加每个设备。共享相同基础主题的设备会发布到相同的 MQTT 主题，无法区分。

{% configuration_basic %}
Base topic:
  description: "Prism 发布到的 MQTT 主题前缀，在 Silla 应用中配置。必须完全匹配，且末尾不能有斜杠。默认值为 `prism`。"
{% endconfiguration_basic %}

## 支持的功能

此集成会创建一个包含以下实体的单一设备。

### 传感器

- **状态**：充电端口的状态（空闲、等待、充电中或已暂停）。
- **功率**：当前输送给车辆的功率。
- **电流**：当前输送给车辆的电流。
- **电压**：测量的线路电压。
- **导引电流**：通过控制导引线向车辆发出的电流信号。
- **会话电量**：当前充电会话期间输送的电量。
- **总电量**：Prism 累计输送的电量。
- **会话开始时间**：车辆连接的时间。Prism 每分钟仅报告一次已流逝的会话时间，因此 Home Assistant 会据此推算开始时间。前端随后会显示一个在更新之间保持准确的时长。在没有车辆连接时该值为未知，并且在充电暂停期间时钟仍会继续运行。
- **错误**：端口报告的故障。Prism MQTT 协议仅记录了“无错误”状态，因此任何其他代码都会被报告为未知。
- **温度**：Prism 的内部温度。
- **电网功率**：从电网获取的功率。正值表示输入，负值表示输出。

### 数字（number）

- **最大充电电流**：端口向车辆提供的最高电流，范围为 6 到 32 A。它与您使用 **+** 和 **-** 按钮调整的设置相同。车辆实际取用的电流可能会更小。

### 选择（select）

- **充电模式**：端口的运行模式：
  - **太阳能**：仅使用可用的剩余功率充电。
  - **正常**：以最大充电电流充电。
  - **已暂停**：在不断开车辆连接的情况下暂停充电。

当负载均衡耗尽可用功率时，Prism 也可能自行暂停充电。该模式无法从 Home Assistant 设置，因此在其持续期间充电模式为 `unknown`。状态传感器仍会将端口报告为已暂停。

## 数据更新

每当数值发生变化时，Prism 都会推送一条 MQTT 消息，因此实体会实时更新。状态主题在代理上以保留（retain）方式存储，因此 Home Assistant 在重启后会立即恢复当前值。会话时间是例外：Prism 发布它时不带保留标志，大约每分钟一次，因此会话开始时间传感器在重启后可能保持未知长达几分钟。

## 已知限制

- 仅支持第一个充电端口。在 Prism DUO 上，第二根电缆不会被暴露。
- 用于自定义负载均衡的电流限制、夜间计划以及充电授权尚未被暴露。
- 太阳能和家庭功率流仅在 Prism 上配置了 Powerwall 或兼容的电表时才有意义；否则它们会报告 `0`。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
