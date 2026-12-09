---
description: 将基于 IronOS 的 Pinecil V2 设备与 Home Assistant 集成的说明。
ha_release: 2024.8
ha_domain: iron_os
---

**IronOS** {% term integration %} 可将 Home Assistant 与 PINE64 的 Pinecil V2 电烙铁无缝连接，实现远程监控和控制。该集成提供温度、功率以及各种其他设置和诊断信息的实时更新。

## 关于 IronOS

**IronOS** 是一款用于智能电烙铁的开源固件，提供功率协商、电池保护和可自定义设置等高级功能。它最初为 TS100 开发，现在支持多种设备，包括首款支持 BLE 的 Pinecil V2。该固件功能完备，支持 31 种语言。

## 如何使用此集成

IronOS 集成让您可以从 Home Assistant 监控和控制智能电烙铁，并自动化相关任务。例如，当电烙铁进入焊接模式时自动打开排烟风扇，并在放下烙铁时将其关闭。您还可以在仪表盘上直接监控烙铁头和手柄的温度，以及功率消耗和输入电压。

## 最低要求

- **Pinecil V2** 需要 IronOS v2.21 或更高版本才能连接到 Home Assistant。请参阅 [Pinecil 文档](https://pine64.org/documentation/Pinecil/Firmware/)了解更新说明。

## 前提条件

IronOS 集成要求您的设备位于 Home Assistant 的蓝牙范围内，Home Assistant 必须配备[蓝牙适配器](/home-assistant/integrations/bluetooth/)。如果设备超出范围，可以在范围内放置一个 [ESPHome 蓝牙代理](https://esphome.io/projects/?type=bluetooth)。在这种情况下，Home Assistant 上不需要蓝牙适配器。

Home Assistant 会检测附近的 IronOS 设备。发现的设备将显示在 {% my integrations title="Settings > Devices & services" %} 的“已发现”部分。

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
"Address":
  description: "检测到的 IronOS 设备的蓝牙地址。"
{% endconfiguration_basic %}

## 数字控件

- **设定温度：** 允许您为电烙铁烙铁头设置所需的目标温度。

## 二进制传感器

- **烙铁头：** 指示当前是否已将烙铁头连接到设备。

## 传感器

- **烙铁头温度：** 监控电烙铁烙铁头的当前温度。
- **手柄温度：** 显示电烙铁手柄的温度。
- **估算功率：** 显示电烙铁的估算功耗。
- **直流输入电压：** 报告提供给电烙铁的电压水平。
- **最后移动时间：** 指示电烙铁最后一次移动的时间（相对于设备的运行时间），可用于活动监控。
- **工作模式：** 指示电烙铁的当前工作状态，例如空闲、焊接、增压、休眠、设置或调试。
- **烙铁头最高温度：** 指示当前插入的电烙铁烙铁头支持的最高温度。
- **功率级别：** 显示脉宽调制（PWM）的占空比（以百分比表示），指示电烙铁的当前功率输出（例如，“50%”表示 50% 的占空比）。
- **电源来源：** 识别电烙铁当前使用的电源，例如直流输入、USB Quick Charge、USB Power Delivery 或 USB Power Delivery VBUS。
- **原始烙铁头电压：** 测量电烙铁热电偶处的原始电压，随后进行偏移补偿并转换为烙铁头温度。
- **烙铁头电阻：** 指示当前插入的电烙铁烙铁头的电阻（例如，短烙铁头为“6.2 Ω”，普通烙铁头为“8 Ω”）
- **运行时间：** 跟踪电烙铁自上次开机以来的总运行时间。
- **霍尔效应强度：**（可选）此功能需要设备[改装霍尔效应传感器](https://pine64.org/documentation/Pinecil/Modifications/Hall_effect_sensor/)。如果支架上装有钕磁铁，则可实现接近检测，并可用于根据烙铁与支架的接近程度校准其进入休眠模式的时机。

## 更新

- **固件：** 更新实体指示固件是否为最新版本，或者您的设备是否有更新的 IronOS 版本可用。有关如何更新设备的更多信息，请参阅 [IronOS 文档](https://ralim.github.io/IronOS/)。

## 设备设置与配置

以下控件允许您自定义焊接设备的设置和选项。某些控件默认处于停用状态，因为它们要么是高级设置，要么不太关键，或者通常无需调整。

### 基本设置

- **增压（Boost）：** 启用或禁用增压功能。启用后，按住前面按钮会暂时将烙铁头提升到增压温度。
- **增压温度：** 定义按住前面按钮时激活的临时温度提升。
- **休眠温度：** 设备在指定的不活动时间（无移动或按钮按下）后降至的温度。
- **休眠超时：** 设备进入休眠模式并降至休眠温度之前所需的不活动持续时间。

- **长按温度步进：** 按住按钮时的温度调整增量。默认为 10°。
- **短按温度步进：** 短按按钮时的温度调整增量。默认为 1°。
- **运动灵敏度：** 控制设备对移动的敏感程度。数值越高灵敏度越高（例如，0 = 关闭运动检测）。
- **霍尔效应灵敏度：** 配置霍尔效应传感器（如果存在）检测磁铁以激活休眠模式的灵敏度。
- **显示亮度：** 调整电烙铁显示屏的亮度。
- **按钮锁定模式：** 配置是否可以锁定按钮以防止意外按压，选项包括禁用、完全锁定或仅增压。
- **显示方向模式：** 设置显示方向，选项包括左手、右手或自动调整。
- **启动行为：** 定义设备开机时进入的模式：禁用、休眠模式、空闲模式（移动前不加热）或焊接模式。
- **烙铁头类型：** 选择正在使用的烙铁头类型：TS100 长头/Hakko T12、Pinecil 短头或 PTS200 短头。自动检测选项可自动识别烙铁头类型。此功能需要 IronOS v2.23 或更高版本。
- **霍尔效应休眠超时：** 指定当霍尔效应传感器（如果存在）检测到与磁铁接近时，设备进入休眠模式前的不活动持续时间。此功能需要 IronOS v2.23 或更高版本。

### 用户界面设置

- **滚动速度：** 调整菜单中描述文本的滚动速度，选项包括慢速或快速。
- **温度显示单位：** 设置温度显示单位为摄氏度（C°）或华氏度（F°）。
- **动画速度：** 调整菜单中图标动画的速度，选项包括关闭、慢速、中速或快速。
- **开机画面持续时间：** 设置开机画面的持续时间，选项包括关闭、1–5 秒或循环。
- **动画循环：** 控制菜单动画是否应连续循环。此设置仅在动画速度启用时适用。
- **详细空闲屏幕：** 在空闲屏幕上启用更详细的视图，与默认的图标视图相比显示包含更多信息的文本。
- **详细焊接屏幕：** 在焊接屏幕上以文本格式启用更详细的视图，减少图形化视觉元素的使用。
- **反色屏幕：** 反转 OLED 屏幕的颜色。
- **交换 +/- 按钮：** 在调整屏幕上反转用于增加和减少温度的按钮分配。
- **冷却屏幕闪烁：** 使空闲屏幕在烙铁头温度超过 50°C 时闪烁烙铁头温度，作为烙铁头仍然很热的警告。

### 电源管理

- **保持唤醒脉冲持续时间：** 指定保持连接的移动电源唤醒的功率脉冲持续时间。较短的持续时间可最大限度地减少功率浪费和不必要的发热。
- **保持唤醒脉冲延迟：** 调整功率脉冲之间的间隔。较长的延迟可减少不必要的发热，但必须足够短以防止移动电源关机。
- **保持唤醒脉冲强度：** 启用并设置功率脉冲的功率。功率脉冲会短暂激活加热元件以汲取足够的功率，防止连接的移动电源进入休眠模式。
- **电源来源：** 设置电源类型，选项包括外部电源或 3S 至 6S 电池配置。
- **每节电池最低电压：** 设置关机前每节电池的最低电压。此值将乘以电池节数（例如，3S：3–3.7V，4–6S：2.4–3.7V）。
- **Power Delivery 超时：** 定义固件在切换到 Quick Charge 之前尝试协商 USB-PD 的时长。建议使用较低的值以加快 PD 协商。
- **功率限制：** 为设备设置自定义功率上限，以将**平均**功率保持在此值以下。注意：无法控制峰值功率。使用 USB-PD 时，限制将是此设置与电源标称功率中的较低者。
- **Quick Charge 电压：** 调整 Quick Charge 协商的最大电压。不影响 USB-PD。为确保安全，请确保该设置与电源的额定电流相符。
- **Power Delivery 3.1 EPR（扩展功率范围）：** 启用 EPR 模式，允许使用[兼容的 USB-C 电源](https://pine64.org/documentation/Pinecil/Power_supplies/Power_supplies/#epr-pd31-140w-chargers)提供高达 28V 的输入电压。选项为 *on*、*off* 和 *safe*（不会动态请求更多功率）。*safe* 选项需要 IronOS v2.23 或更高版本。

### 高级设置

这些设置面向有技术经验的用户，更改前需要仔细考虑。

- **分压器：** 微调测量的电压，以补偿不同设备之间电压检测电阻的差异。
- **校准偏移：** 调整热电偶测量的校准，热电偶测量决定了烙铁头显示的温度。
- **校准 CJC（冷端补偿）：** 在下次启动时启动热电偶校准，以提高温度精度。仅在温度读数持续不准确时才需要。校准前请确保设备处于室温。更多详情，请参阅[文档](https://ralim.github.io/IronOS/Settings/#setting-calibrate-cjc-at-next-boot)。

### 保存与恢复

- **保存设置：** 保存当前配置以使其永久生效。在进行更改后使用此功能，以确保更改在设备重启后仍然保留。
- **恢复默认设置：** 将所有配置选项重置为出厂默认值。注意：此操作无法撤销，所有自定义设置都将丢失。要保留自定义设置，请在恢复默认值之前创建一个 {% term scene %}。

## 自动化

通过一个即用型蓝图开始使用这个 IronOS 自动化示例！

### 焊接排烟风扇自动化

在开始焊接时自动激活排烟风扇，并在电烙铁空闲时将其停用。

{% my blueprint_import badge blueprint_url="<https://community.home-assistant.io/t/ironos-soldering-fume-extractor-automation-pinecil-v2/802156>" %}

{% details "Example YAML configuration" %}

```yaml
triggers:
  - trigger: state
    entity_id: sensor.pinecil_operating_mode
    to: soldering
    id: start soldering
    from:
  - trigger: state
    entity_id: sensor.pinecil_operating_mode
    from: soldering
    to: idle
    id: stop soldering
actions:
  - if:
      - condition: trigger
        id:
          - start soldering
    then:
      - action: switch.turn_on
        target:
          entity_id: switch.fume_extractor
  - if:
      - condition: trigger
        id:
          - stop soldering
    then:
      - action: switch.turn_off
        target:
          entity_id: switch.fume_extractor
```

{% enddetails %}

## 数据更新

此集成在设备通电期间保持活动的蓝牙连接，每 5 秒刷新一次数据。

### 已知限制

- IronOS 不支持通过蓝牙开机、从休眠中唤醒或从空闲模式唤醒。这些操作受到限制，以确保安全并防止设备的意外操作。
- 无法从 Home Assistant 更新设备，因为 IronOS 不支持无线（OTA）更新。

### 故障排除

- **错误：`Characteristic f6d70xxx-5a10-4eba-aa55-33e27f9bc533 was not found!`**：
  
  使用 ESPHome BLE 代理时，可能会出现此错误，因为缓存的 GATT 特征（characteristic）最大数量过小。IronOS 在 Pinecil V2 上公开了超过 60 个特征，超出了默认限制。要解决此问题，请使用以下设置重新编译 ESPHome 蓝牙代理的固件：  

  ```yaml
  esp32:
    board: ${board}
    framework:
      type: esp-idf
      sdkconfig_options:
        CONFIG_BT_GATTC_MAX_CACHE_CHAR: "100"
  ```

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，并在问题再次出现时立即停止调试日志（_调试日志文件将自动开始下载_）。此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

此集成可以通过以下步骤移除：

{% include integrations/remove_device_service.md %}
4. Home Assistant 将自动重新发现该设备。如果您不想看到它，请选择忽略。
