---
description: 有关如何将 OpenDisplay 电子墨水屏集成到 Home Assistant 的说明。
ha_release: 2026.4
ha_domain: opendisplay
---

**OpenDisplay** {% term integration %} 集成让您可以通过低功耗蓝牙（Bluetooth Low Energy）在 Home Assistant 中使用 [OpenDisplay](https://opendisplay.org/) 电子墨水屏。您可以在自动化和脚本中向显示屏上传图像。

## 支持的设备

任何运行 [OpenDisplay 固件](https://opendisplay.org/firmware/install/) 的设备均受支持。有关支持的开发板和显示屏的完整列表，请参阅 [OpenDisplay 硬件兼容性页面](https://opendisplay.org/firmware/seeed_display_compatibility.html)。

## 不支持的设备

- 带有 40 针或 60 针连接器的显示屏（例如 10.3 英寸单色面板）因连接器不兼容而不受支持。
- Shelly 蓝牙代理不支持主动的低功耗蓝牙连接，无法上传图像。

## 前提条件

- 一个支持主动连接的、可正常工作的 [蓝牙](/home-assistant/integrations/bluetooth) 设置，例如：
  - 内置蓝牙适配器
  - 固件版本为 2022.9.3 或更高版本的 ESPHome 蓝牙代理
- 一台已通电且在蓝牙范围内的 OpenDisplay 设备。

{% include integrations/config_flow.md %}

一旦 [蓝牙](/home-assistant/integrations/bluetooth) 集成处于活动状态，OpenDisplay 设备就会被自动发现。

### 加密

OpenDisplay 设备可能要求低功耗蓝牙通信使用 AES-128 加密。如果您的设备需要加密，在首次连接尝试后，设置流程会要求您输入 32 位十六进制加密密钥。设备启动时会显示该密钥。

{% tip %}
为避免手动输入密钥，您可以扫描设备显示屏上的二维码。打开的页面会显示加密密钥。复制该密钥，然后将其粘贴到 Home Assistant 中。
{% endtip %}

如果您在设置设备后加密密钥发生了变化，Home Assistant 会提示您输入新密钥。

## 支持的功能

**OpenDisplay** 集成提供以下实体。

### 二进制传感器

- **连接性**：报告 Home Assistant 最近是否收到来自该设备的低功耗蓝牙广播。

### 传感器

配置了 [OpenDisplay Flex](https://opendisplay.org/protocol/flex-standard.html) 的设备（包括使用 OpenDisplay Toolbox 预设设置的设备）可以提供以下诊断传感器。其他 OpenDisplay 设备仅提供 **连接性** 二进制传感器。

- **温度**：设备芯片温度。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **电池电压**：所连接电池的电压。当设备使用电池或太阳能供电时可用。默认禁用。
- **电池**：以百分比表示的电池电量。当设备使用电池或太阳能供电时可用。

### 按钮事件

配置了物理输入的 [OpenDisplay Flex](https://opendisplay.org/protocol/flex-standard.html) 设备会提供 {% term event %} 实体。Home Assistant 会为每个物理按钮创建一个事件实体。

- `press_start`：按钮被按下。
- `press_end`：按钮被释放。

要在按下按钮时启动自动化，请使用 [按钮按下](/home-assistant/triggers/button.pressed/) 触发器。

{% note %}
Home Assistant 通过比较低功耗蓝牙广播来检测按钮事件，因此不需要主动的蓝牙连接。发生在两次广播之间的按下和释放操作可能无法被检测到。
{% endnote %}

{% include integrations/actions.md %}

## OpenDisplay 自动化示例

您可以使用自动化在合适的时间显示信息或图像。

{% include docs/paste_yaml_tip.md %}

### 自动化：每天早上显示每日图像

每天早上在显示屏上显示媒体文件夹中的图像。

- **触发器**：时间：07:00:00
- **动作**：OpenDisplay：上传图像
  - **设备**：您的 OpenDisplay 设备
  - **图像**：要显示的图像

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Show the daily image on the display"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: opendisplay.upload_image
      data:
        device_id: "a1b2c3d4e5f6"
        image:
          media_content_id: "media-source://media_source/local/daily.png"
          media_content_type: "image/png"
{% endexample %}

{% enddetails %}

### 自动化：日落时显示图像

在日落时更改显示屏上的图像。

- **触发器**：日落
- **动作**：OpenDisplay：上传图像
  - **设备**：您的 OpenDisplay 设备
  - **图像**：要显示的图像

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Show a sunset image on the display"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: opendisplay.upload_image
      data:
        device_id: "a1b2c3d4e5f6"
        image:
          media_content_id: "media-source://media_source/local/sunset.png"
          media_content_type: "image/png"
{% endexample %}

{% enddetails %}

## 已知限制

- 低功耗蓝牙的覆盖范围有限。距离蓝牙适配器较远的显示屏可能传输不稳定。
- 开始新的图像上传会取消同一集成条目中已在进行的上传。

## 故障排除

### 未发现设备

#### 解决方法

检查 [蓝牙](/home-assistant/integrations/bluetooth) 集成是否已设置并正常工作。然后，确认您的 OpenDisplay 设备已通电，并且在 Home Assistant 主机或 ESPHome 蓝牙代理的范围内。

### 身份验证失败

#### 描述

Home Assistant 中存储的加密密钥与设备上的密钥不再匹配。

#### 解决方法

前往 {% my integration domain="opendisplay" title="**Settings** > **Devices & services** > **OpenDisplay**" %}，选择 **重新进行身份验证** 以输入正确的密钥。

### 图像上传因连接错误而失败

#### 描述

低功耗蓝牙连接在较远距离下可能会中断。

#### 解决方法

将显示屏移近您的蓝牙适配器。如果您使用 ESPHome 蓝牙代理，请检查其 Wi-Fi 连接是否稳定。

### 图像显示为旋转或颠倒

#### 描述

Home Assistant 在处理图像之前会自动应用 EXIF 方向信息。

#### 解决方法

如果图像仍然旋转，请使用 **上传图像** 动作中的 **旋转** 选项进行纠正。

## 移除集成

{% include integrations/remove_device_service.md %}
