---
description: 将 HP 打印机集成到 Home Assistant 的说明。
ha_release: 2026.11
ha_domain: hp_printer
---

**HP Printer** {% term integration %} 将 Home Assistant 连接到本地网络中的 [HP](https://www.hp.com/) 打印机。

它读取打印机通过其内置 Web 服务器发布的信息：打印机状态、墨水或碳粉余量，以及打印、扫描、复印和传真的页数计数器。无需云账户。

## 使用场景

- 当墨水或碳粉盒余量不足时收到通知，以便及时订购替换耗材。
- 当纸盒为空时收到通知。
- 跟踪一段时间内打印、扫描和复印的页数，例如比较彩色和黑白使用情况。

## 支持的设备

该集成适用于具有内置 Web 服务器（在浏览器中输入打印机 IP 地址时打开的页面）并通过该服务器报告数据的 HP 打印机。

以下打印机已知可以正常工作：

- HP Color LaserJet M255dw
- HP ENVY Photo 7830 All-in-One
- HP OfficeJet Pro 9022e

创建哪些传感器取决于打印机型号。例如，没有扫描仪或传真功能的打印机不会获得扫描仪或传真传感器。

## 不支持的设备

以下设备不受支持：

- 仅通过 USB 连接、没有网络连接的打印机。
- 内置 Web 服务器仅通过 HTTPS 响应的打印机。
- 不报告序列号的打印机。

## 前提条件

1. 将打印机连接到您的网络。
2. 找到打印机的 IP 地址。通常可以从打印机的控制面板打印出来，例如在网络设置中，或通过打印网络配置页。
3. 可选但建议：在路由器中为打印机分配固定 IP 地址，这样重启后地址不会改变。
4. 检查打印机的内置 Web 服务器是否可访问：在浏览器中打开 `http://<printer IP address>/DevMgmt/ProductConfigDyn.xml` 和 `http://<printer IP address>/DevMgmt/ProductStatusDyn.xml`，将 `<printer IP address>` 替换为您打印机的 IP 地址。浏览器应显示两个 XML 文档。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "打印机的 IP 地址或主机名。例如，`192.168.1.12`。"
{% endconfiguration_basic %}

## 支持的功能

每台打印机在 Home Assistant 中作为一个设备添加，并带有以下实体。
某些实体默认处于禁用状态。要使用它们，请先[启用它们](/home-assistant/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity)。

### 传感器

- **状态（Status）**
  - **描述**：打印机当前正在执行的操作。
  - **值**：正在取消任务、正在复印、省电模式、关机、正在打印、就绪、正在扫描、纸盒为空。
  - **备注**：如果打印机报告的状态不在此列表中，传感器将显示为未知。
- **青色余量（Cyan level）**、**品红色余量（Magenta level）**、**黄色余量（Yellow level）**、**黑色余量（Black level）**、**三色余量（Tri-color level）**
  - **描述**：墨盒或碳粉盒中剩余墨水或碳粉的估计百分比。
  - **备注**：打印机报告的每个墨盒都会创建一个传感器。三色（Tri-color）用于青色、品红色和黄色组合在一起的墨盒。当墨盒被取出时，其传感器将显示为不可用。
- **青色剩余页数（Cyan pages remaining）**、**品红色剩余页数（Magenta pages remaining）**、**黄色剩余页数（Yellow pages remaining）**、**黑色剩余页数（Black pages remaining）**、**三色剩余页数（Tri-color pages remaining）**
  - **描述**：墨盒还能打印的估计页数。
  - **备注**：仅在打印机报告此估计值时创建。许多喷墨打印机不报告。
- **已打印页数（Printed pages）**
  - **描述**：已打印的总页数。
- **已打印黑白页数（Printed black and white pages）**
  - **描述**：以黑白方式打印的页数。
- **已打印彩色页数（Printed color pages）**
  - **描述**：以彩色方式打印的页数。
- **单面打印张数（Printed single-sided sheets）**
  - **描述**：单面打印的张数。
  - **备注**：默认禁用。
- **双面打印张数（Printed double-sided sheets）**
  - **描述**：双面打印的张数。
  - **备注**：默认禁用。
- **卡纸次数（Paper jams）**
  - **描述**：打印时卡纸的次数。在设备页面上显示为诊断信息。
- **取纸失败次数（Paper mispicks）**
  - **描述**：打印机未能拾取纸张的次数。在设备页面上显示为诊断信息。
  - **备注**：默认禁用。
- **已扫描页数（Scanned pages）**
  - **描述**：已扫描的总页数。
- **从进纸器扫描的页数（Scanned pages from document feeder）**
  - **描述**：从自动进纸器扫描的页数。
  - **备注**：默认禁用。
- **从玻璃面板扫描的页数（Scanned pages from glass）**
  - **描述**：从扫描仪玻璃面板扫描的页数。
  - **备注**：默认禁用。
- **双面扫描张数（Scanned double-sided sheets）**
  - **描述**：双面扫描的张数。
  - **备注**：默认禁用。
- **扫描仪卡纸次数（Scanner jams）**
  - **描述**：进纸器中卡纸的次数。在设备页面上显示为诊断信息。
  - **备注**：默认禁用。
- **扫描仪取纸失败次数（Scanner mispicks）**
  - **描述**：进纸器未能拾取纸张的次数。在设备页面上显示为诊断信息。
  - **备注**：默认禁用。
- **已复印页数（Copied pages）**
  - **描述**：已复印的总页数。
- **已传真页数（Faxed pages）**
  - **描述**：已传真的总页数。

### 二进制传感器

- **以太网（Ethernet）**
  - **描述**：打印机的有线网络端口是否已连接。在设备页面上显示为诊断信息。
- **Wi-Fi**
  - **描述**：打印机是否已连接到 Wi-Fi 网络。在设备页面上显示为诊断信息。
- **USB**
  - **描述**：是否有计算机连接到打印机的 USB 端口。在设备页面上显示为诊断信息。
  - **备注**：默认禁用。
- **云注册（Cloud registered）**
  - **描述**：打印机是否已注册到 HP 的云打印服务。在设备页面上显示为诊断信息。
- **云服务（Cloud services）**
  - **描述**：打印机中是否已开启 HP 的云服务。在设备页面上显示为诊断信息。

创建哪些二进制传感器取决于打印机报告的内容。例如，没有有线网络端口的打印机不会获得**以太网（Ethernet）**传感器。

## HP Printer 自动化示例

此集成的传感器是耗材和维护自动化的良好基础。
以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：墨水不足时通知

当黑色墨盒低于 10% 时向您的手机发送通知，以便及时订购新的墨盒。

- **触发器**：数值状态
  - **实体**：黑色余量（Black level）（`sensor.office_printer_black_level`）
  - **低于**：10
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "墨水不足时通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the printer ink is running low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.office_printer_black_level
      below: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The black cartridge of the printer is at
          {{ states('sensor.office_printer_black_level') }}%.
{% endexample %}

{% enddetails %}

### 自动化：纸盒为空时通知

当打印机纸张用完时向您的手机发送通知。

- **触发器**：状态
  - **实体**：状态（Status）（`sensor.office_printer_status`）
  - **变为**：纸盒为空
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "纸盒为空时通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the printer paper tray is empty"
  triggers:
    - trigger: state
      entity_id: sensor.office_printer_status
      to: "tray_empty"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The printer is out of paper."
{% endexample %}

{% enddetails %}

## 数据更新

**HP Printer** 集成每分钟{% term polling "polling 轮询" %}一次打印机。

当打印机关闭或无法访问时，其实体将变为不可用。打印机重新上线后的下一次更新时它们会恢复。

## 已知限制

- 该集成是只读的。它无法管理打印任务或更改打印机设置。
- 该集成通过端口 80 上的 HTTP 连接。不支持仅接受 HTTPS 的打印机。
- 打印头不作为耗材显示。
- 如果打印机的 IP 地址发生变化，请移除该集成并使用新地址重新添加。

## 故障排除

### 无法设置打印机

#### 症状：设置过程中出现“连接失败”

尝试设置集成时，表单显示连接失败的消息。

#### 描述

Home Assistant 无法从打印机的内置 Web 服务器读取打印机信息。

#### 解决方法

1. 确保打印机已开机并连接到网络。
2. 在浏览器中打开 `http://<printer IP address>/DevMgmt/ProductConfigDyn.xml` 和 `http://<printer IP address>/DevMgmt/ProductStatusDyn.xml`，将 `<printer IP address>` 替换为您打印机的 IP 地址。
   - 如果页面无法加载，请检查 IP 地址，并确保 Home Assistant 和打印机在同一网络中。
   - 如果任一页面可以加载但未显示 XML 文档，则您的打印机型号不受支持。

### 实体不可用

#### 症状：打印机的所有实体都显示为不可用

#### 描述

打印机未响应最后一次更新。打印机关闭时这是正常现象。某些打印机进入深度睡眠模式时也会停止响应。

#### 解决方法

1. 打开打印机。实体会在一分钟内恢复。
2. 如果打印机有自动关机或深度睡眠设置，请考虑在打印机设置中更改它。
3. 如果打印机的 IP 地址已更改，请移除该集成并使用新地址重新添加。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
