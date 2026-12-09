---
description: 关于如何将 Novy 抽油烟机集成到 Home Assistant 的说明。
ha_release: 2026.5
ha_domain: novy_cooker_hood
---

**Novy Cooker Hood** {% term integration %} 集成让您可以通过兼容的 RF 发射器，经由 433.92&nbsp;MHz 无线电控制 [Novy](https://www.novy.com/) 抽油烟机的灯光和排风。例如，当智能插座报告有功率消耗时，您可以自动以 50% 的速度运行排风扇，还可以通过 Assist 用语音控制灯光，这在厨房里双手忙碌时非常方便。

## 支持的设备

该集成控制随附白色 RF 遥控器（型号 840029）的 Novy 抽油烟机。

## 不支持的设备

以下设备不受支持：

- 随附 840029 以外遥控器的高端 Novy 抽油烟机。
- 使用 Novy Connect 应用（不同协议）的较新型 Novy 抽油烟机。
- 没有 RF 遥控器的 Novy 抽油烟机，例如仅支持触摸或仅支持有线的型号。

## 支持的功能


**Novy Cooker Hood** 集成提供以下实体。状态为假定状态，并会在重启后恢复。请参阅[已知限制](#known-limitations)。

### 风扇

- **风扇**
  - **描述**：以四档速度（25%、50%、75%、100%）控制排风扇。

### 灯光

- **灯**
  - **描述**：开关抽油烟机的灯光。

## 前提条件

{% include integrations/radio_frequency_controlled.md %}

发射器必须支持 433.92&nbsp;MHz <abbr title="On-Off Keying">OOK</abbr> 传输。例如，您可以使用 [ESPHome](/home-assistant/integrations/esphome/) 或 [Broadlink](/home-assistant/integrations/broadlink/) 设备。

您还需要抽油烟机的配对码。新抽油烟机的配对码为 1；如果您的配对码已被更改，请按照 Novy 手册中的按键组合读取它。遥控器的绿色 LED 闪烁一次表示配对码 1，闪烁两次表示配对码 2，依此类推，最多到 10。

{% include integrations/config_flow.md %}

## 配置

{% configuration_basic %}
Radio frequency transmitter:
  description: "Home Assistant 用于发送命令的 RF 发射器。仅显示支持 433.92&nbsp;MHz OOK 传输的发射器。"
Code:
  description: "抽油烟机配对的配对码（1 到 10）。如果您未更改出厂默认设置，请使用配对码 1。这 10 个配对码可以让两台抽油烟机或其他 433&nbsp;MHz 设备共存而互不干扰。"
{% endconfiguration_basic %}

随后 Home Assistant 会开关灯光，以便您确认配对码。如果灯光有反应，请选择**完成**，否则选择**重试**以尝试其他配对码。


## 示例

### 灶具使用时将排风扇速度设为 50%

使用灶具智能插座，在开始烹饪时以 50% 的速度打开排风扇，并在烹饪结束几分钟后将其关闭。

```yaml
- alias: "Hood follows the hob"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.hob_power
      above: 50
      id: hob_on
    - trigger: numeric_state
      entity_id: sensor.hob_power
      below: 10
      for:
        minutes: 5
      id: hob_off
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: hob_on
          sequence:
            - action: fan.turn_on
              target:
                entity_id: fan.novy_cooker_hood
              data:
                percentage: 50
        - conditions:
            - condition: trigger
              id: hob_off
          sequence:
            - action: fan.turn_off
              target:
                entity_id: fan.novy_cooker_hood
```

将 `sensor.hob_power` 替换为您灶具的活动实体，并根据您的电器调整阈值。

## 数据更新

抽油烟机使用单向 433.92&nbsp;MHz 协议：Home Assistant 只发送命令，不接收任何数据。Home Assistant 中显示的状态是最后发送的命令，并会在重启后恢复。

## 已知限制

### Home Assistant 不知道抽油烟机正在做什么

抽油烟机不会回报其状态。如果您通过物理遥控器更改灯光或风扇速度，Home Assistant 中的值将保持错误，直到您再次从 Home Assistant 控制抽油烟机。
### 两台 Novy 抽油烟机需要不同的配对码

如果两台抽油烟机共用同一个发射器，请将它们设置为不同的配对码，以免它们对彼此的命令作出反应。
### 其他 433&nbsp;MHz 设备可能会造成干扰

气象站、门铃和车库门开启器使用相同的频率。发射器与抽油烟机之间的距离和墙壁也会降低可靠性。

## 故障排除

### 从 Home Assistant 控制时抽油烟机没有反应

1. 检查配置的配对码是否与抽油烟机的配对码一致。按照 Novy 手册中的按键组合从遥控器读取当前配对码（绿色 LED 每个配对码闪烁一次）。如果不确定，请重新添加集成并逐一尝试每个配对码（1-10），直到验证成功。
2. 检查 RF 发射器实体在 {% my integrations title="**Settings** > **Devices & services**" %} 中是否可用。
3. 将发射器移近抽油烟机，或移除两者之间的障碍物。金属厨房电器和厚实的墙壁会削弱 433&nbsp;MHz 信号。
4. 检查是否有其他 433&nbsp;MHz 设备，或使用相同配对码的邻居的抽油烟机，正在产生干扰。

### 设置验证失败，提示“无法发送测试命令”

RF 发射器无法发送命令。检查它是否在线且可访问，必要时重启它，然后选择**重试**。

### Home Assistant 中的灯光或风扇状态与抽油烟机不一致

Home Assistant 无法读取抽油烟机的真实状态。要重新同步，请从 Home Assistant 控制该实体，使假定状态与实际情况一致。为避免将来出现不同步，请始终如一地使用 Home Assistant 或遥控器。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
