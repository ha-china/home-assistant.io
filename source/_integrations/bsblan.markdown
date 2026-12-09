---
description: 将 BSBLan 设备集成到 Home Assistant 的说明。
ha_release: '0.110'
ha_domain: bsblan
---

**BSB-LAN** {% term integration %} 集成可将 [BSB-LAN](https://github.com/fredlcore/BSB-LAN) 设备集成到 Home Assistant 中。

BSBLan 是一款由 `Frederik Holst` 在众多其他贡献者的帮助下制造的设备。v3 版开发板专为 Arduino Due 配合 Ethernet-Shield 设计，用于通过网页控制供暖系统，例如 `Elco Thision`、`Brötje` 及类似系统。此外还有 ESP32 版本的开发板。

它可以通过 Boiler-System-Bus（锅炉系统总线）、Local Process Bus（本地过程总线）以及 <abbr title="Punkt-zu-Punkt Schnittstelle">PPS</abbr>（点对点接口）与供暖系统通信。有关它支持哪些系统的更多信息，请查看其[文档](https://docs.bsb-lan.de)。

{% include integrations/config_flow.md %}

对于身份验证，支持使用用户名和密码的 HTTP 身份验证，或使用 passkey。请任选其一。

如果您的供暖系统包含多个供暖回路，Home Assistant 会在设置过程中自动发现可用的回路。该集成会创建一个用于共享实体的主 BSB-LAN 设备，并将每个检测到的供暖回路添加为独立设备，通过主 BSB-LAN 设备连接，这样您就可以独立控制每个区域。

如果您的供暖系统之后发生了变化，例如您在控制器中启用了额外的回路，请运行该集成的重新配置流程，让 Home Assistant 发现更新后的回路列表。

## 支持的功能

根据您的系统和可用的供暖回路，以下实体可用：

- 按钮
- 空调（climate）
- 诊断
- 数字（number）
- 传感器
- 热水器

### 设备结构

该集成在 Home Assistant 中按设备对实体进行分组：

- 主 BSB-LAN 设备包含共享实体，例如**同步时间**按钮和室外温度传感器。
- 每个检测到的供暖回路都会显示为独立设备，通过主 BSB-LAN 设备连接，并带有其空调实体和温度传感器。
- 如果您的系统支持生活热水，它也可以显示为独立设备，通过主 BSB-LAN 设备连接。

### 按钮

- **同步时间**：将 BSB-LAN 设备的时间与当前的 Home Assistant 时间同步。当您设备的时间出现偏差或与 Home Assistant 的时间不一致时，可以使用它。

**同步时间**按钮显示在设备页面的**配置**部分下，默认不会显示在您的仪表盘上。您也可以通过 `bsblan.sync_time` 动作以编程方式触发相同的同步操作，例如在每日自动化中使用。

### 空调（climate）

- Home Assistant 会为每个检测到的供暖回路创建一个空调实体。
- 它们在 Home Assistant 中显示为**供暖回路 1** 和**供暖回路 2**，具体取决于您的系统提供了哪些回路。
- 每个供暖回路都有自己的设备，通过主 BSB-LAN 设备连接。

目标温度是控制器当前使用的设定值。模式和预设决定了它是哪个设定值：

- **自动**：供暖回路遵循其时间程序。预设会显示当前生效的是舒适档还是节能档。
- **制热**并选择**舒适**预设：供暖回路加热到舒适设定值，直到您更改模式或预设。
- **制热**并选择**节能**预设：供暖回路加热到节能设定值，直到您更改模式或预设。
- **关闭**：供暖回路仅在防冻保护时加热。选择预设会将其切换为**制热**。

在**自动**模式下，选择预设会覆盖时间程序，直到其下一个切换点。

在**制热**模式下，更改目标温度会更改舒适设定值，或者在**节能**预设激活时更改节能设定值。在**自动**和**关闭**模式下，设定值由控制器决定，因此更改目标温度不会产生任何效果。要更改**自动**模式使用的温度，请更改供暖回路的[舒适温度和节能温度](#numbers)。

通过 PPS 连接的控制器不支持预设。

### 热水器

- 如果您的供暖系统提供生活热水控制，Home Assistant 会为其创建一个热水器实体。
- 热水器实体有自己的设备，通过主 BSB-LAN 设备连接。
- 目标温度是控制器当前使用的热水设定值，根据其释放程序的不同，可能是标称设定值或节能设定值。更改它会更改该设定值。
- 当热水器关闭时，目标温度显示防冻保护设定值，更改它不会产生任何效果。

### 数字（number）

Home Assistant 会为每个供暖回路和生活热水的设定值创建数字实体。它们显示在供暖回路或生活热水设备页面的**配置**部分下。

- **舒适温度**和**节能温度**：供暖回路在其时间程序的舒适时段和节能时段使用的设定值。
- **标称温度**和**节能温度**：生活热水的设定值。

您可以随时更改设定值，即使控制器当前并未使用它。节能设定值不能高于舒适或标称设定值，因此 Home Assistant 会拒绝会破坏此顺序的更改。

只有当您的控制器提供该设定值时，才会显示对应的数字实体。

### 传感器

根据您的供暖系统，以下传感器可用：

- 温度，每个供暖回路一个
- 室外温度
- 总能耗（默认禁用）

要使用**总能耗**传感器，请在 Home Assistant 中[启用该实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

{% note %}
**总能耗**传感器不是实时的。它以 1 kWh 为步长更新，因此只有在又消耗了 1 kWh 之后数值才会变化。
{% endnote %}

{% include integrations/actions.md %}

## 示例

以下示例展示了如何在 Home Assistant 自动化中使用 BSB-LAN 集成的动作。

### 设置工作日和周末计划

此示例为工作日和周末设置不同的计划。每天可以有多个时间段。

```yaml
action: bsblan.set_hot_water_schedule
target:
  device_id: abc123device456
data:
  monday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  tuesday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  wednesday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  thursday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  friday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  saturday_slots:
    - start_time: "08:00:00"
      end_time: "22:00:00"
  sunday_slots:
    - start_time: "08:00:00"
      end_time: "22:00:00"
```

### 季节性计划自动化

此示例根据季节自动调整热水计划。


```yaml
automation:
  - alias: "Set hot water schedule - winter"
    triggers:
      - trigger: state
        entity_id: sensor.season
        to: winter
    actions:
      - action: bsblan.set_hot_water_schedule
        target:
          device_id: "{{ device_id('water_heater.bsblan_hot_water') }}"
        data:
          monday_slots:
            - start_time: "05:00:00"
              end_time: "08:30:00"
            - start_time: "16:00:00"
              end_time: "23:00:00"
          tuesday_slots:
            - start_time: "05:00:00"
              end_time: "08:30:00"
            - start_time: "16:00:00"
              end_time: "23:00:00"
          wednesday_slots:
            - start_time: "05:00:00"
              end_time: "08:30:00"
            - start_time: "16:00:00"
              end_time: "23:00:00"
          thursday_slots:
            - start_time: "05:00:00"
              end_time: "08:30:00"
            - start_time: "16:00:00"
              end_time: "23:00:00"
          friday_slots:
            - start_time: "05:00:00"
              end_time: "08:30:00"
            - start_time: "16:00:00"
              end_time: "23:00:00"
          saturday_slots:
            - start_time: "07:00:00"
              end_time: "23:00:00"
          sunday_slots:
            - start_time: "07:00:00"
              end_time: "23:00:00"

  - alias: "Set hot water schedule - summer"
    triggers:
      - trigger: state
        entity_id: sensor.season
        to: summer
    actions:
      - action: bsblan.set_hot_water_schedule
        target:
          device_id: "{{ device_id('water_heater.bsblan_hot_water') }}"
        data:
          monday_slots:
            - start_time: "06:00:00"
              end_time: "07:00:00"
            - start_time: "18:00:00"
              end_time: "20:00:00"
          tuesday_slots:
            - start_time: "06:00:00"
              end_time: "07:00:00"
            - start_time: "18:00:00"
              end_time: "20:00:00"
          wednesday_slots:
            - start_time: "06:00:00"
              end_time: "07:00:00"
            - start_time: "18:00:00"
              end_time: "20:00:00"
          thursday_slots:
            - start_time: "06:00:00"
              end_time: "07:00:00"
            - start_time: "18:00:00"
              end_time: "20:00:00"
          friday_slots:
            - start_time: "06:00:00"
              end_time: "07:00:00"
            - start_time: "18:00:00"
              end_time: "20:00:00"
          saturday_slots:
            - start_time: "08:00:00"
              end_time: "21:00:00"
          sunday_slots:
            - start_time: "08:00:00"
              end_time: "21:00:00"
```


有关 BSBLan 设备的更多文档，请查看[手册](https://docs.bsb-lan.de)。

要查看已成功与 BSB-LAN 配合使用的系统的更详细列表，请访问相应的链接：

[支持的供暖系统](https://docs.bsb-lan.de/supported_heating_systems.html)

该集成已使用稳定固件版本 `5.0.16-20250525002819` 进行测试。较新的固件版本可能无法工作，因为 API 可能已发生变化。对于自动发现，请使用最新版本：[release 5.0](https://github.com/fredlcore/bsb-lan/releases/tag/v5.0)。

## 数据更新

该集成每 12 秒{% term polling "polling 轮询" %}一次 BSB-LAN 设备以获取状态和传感器数值，每 5 分钟轮询一次生活热水设置。每个计划在启动时读取一次，并在 Home Assistant 写入该计划后再次读取。
