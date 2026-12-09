---
description: 从 Home Assistant 控制 JVC 投影仪，并在自动化中使用其电源状态、信号信息和画面设置。
ha_release: '2023.6'
ha_domain: jvc_projector
---

**JVC Projector** {% term integration %} 集成让您可以从 Home Assistant 控制并自动化 [JVC 投影仪](https://www.jvc.com/usa/projectors/)。您可以打开和关闭投影仪、发送遥控命令、更改输入和画面模式等设置，并在自动化中使用电源状态和信号信息。

## 支持的设备

该集成支持带有 LAN 端口的 JVC D-ILA 投影仪，包括以下型号及其地区版本：

- DLA-NZ900 和 NZ800（DLA-RS4200 和 RS3200）
- DLA-NZ700 和 NZ500（DLA-RS2200 和 RS1200）
- DLA-NZ9、NZ8、NZ7 和 NP5（DLA-RS4100、RS3100、RS2100 和 RS1100）
- DLA-NX9、NX7 和 NX5（DLA-RS3000、RS2000 和 RS1000）
- DLA-Z1（DLA-RS4500）
- DLA-X990R、X970R、X790R、X770R、X590R 和 X570R（DLA-RS640、RS620、RS540、RS520、RS440 和 RS420）
- DLA-X950R、X750R 和 X550R（DLA-RS600、RS500 和 RS400）
- DLA-X900R、X700R 和 X500R（DLA-RS67、RS57 和 RS49）
- DLA-X95R、X75R、X55R 和 X35（DLA-RS66、RS56、RS48 和 RS46）
- DLA-X90R、X70R 和 X30（DLA-RS65、RS55 和 RS45）

集成无法识别的投影仪仅获得基础支持：**Power** 二进制传感器、**Status** 和 **Light Time** 传感器、**Input** 选择器以及遥控器。

## 前提条件

1. 将投影仪的 LAN 端口连接到与 Home Assistant 相同的网络，并记下投影仪的 IP 地址。
2. 某些 JVC 投影仪在接受网络控制之前需要网络密码。如果您的投影仪使用密码，请提前准备好。密码在投影仪的网络设置中设置。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "投影仪的 IP 地址或主机名。"
Port:
  description: "投影仪的网络控制端口。默认值为 `20554`。仅当您更改了投影仪上的通信端口时才需要修改。"
Password:
  description: "投影仪的网络密码。如果投影仪不使用网络密码，请留空。"
{% endconfiguration_basic %}

如果投影仪上的密码发生更改，Home Assistant 会要求您输入新密码。

## 支持的功能

**JVC Projector** 集成为投影仪创建一个设备。设备信息显示投影仪的型号代码、固件版本和 MAC 地址。型号代码是 JVC 内部使用的型号代码，例如 DLA-NZ8 的代码为 `B5A2`。

该集成提供以下实体。您的型号不支持的功能不会创建对应实体。

### 遥控器

该集成为投影仪创建一个[遥控器（remote）](/home-assistant/integrations/remote/)实体。它可以打开和关闭投影仪，您还可以通过[**发送遥控命令**](/home-assistant/actions/remote.send_command/)动作发送以下命令。

导航：

- `menu`、`advanced-menu`
- `up`、`down`、`left`、`right`
- `ok`、`back`
- `info`、`hide`

输入：

- `input`
- `hdmi1`、`hdmi2`

画面：

- `picture-mode`、`picture-adjust`
- `natural`、`cinema`
- `mode-1` 至 `mode-10`
- `color-profile`、`color-temp`
- `gamma`、`gamma-settings`
- `mpc`、`cmd`

镜头与安装：

- `lens-control`、`lens-aperture`
- `anamorphic`
- `setting-memory`

3D：

- `3d-format`

例如，以下动作可打开投影仪菜单：

{% example %}
action: |
  action: remote.send_command
  target:
    entity_id: remote.jvc_projector
  data:
    command: menu
{% endexample %}

### 二进制传感器

- **Power**
  - **描述**：投影仪是否已开启。当 **Status** 传感器显示 **On** 或 **Warming** 时为开启，否则为关闭。
  - **可用型号**：全部

### 传感器

- **Status**
  - **描述**：投影仪的电源状态：**On**、**Warming**、**Cooling**、**Standby** 或 **Error**。
  - **可用型号**：全部
- **Light Time**
  - **描述**：光源（灯泡或激光）已使用的时长。
  - **单位**：h
  - **可用型号**：全部
- **Color Depth**
  - **描述**：输入信号的颜色深度。
  - **可用型号**：全部
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Color Space**
  - **描述**：输入信号的颜色空间。
  - **可用型号**：DLA-X500R、X700R、X900R 及更新型号
  - **备注**：默认禁用。
- **HDR**
  - **描述**：输入信号的 HDR 格式。
  - **可用型号**：DLA-Z1 以及 DLA-NX、NP 和 NZ 系列
  - **备注**：默认禁用。
- **Resolution**
  - **描述**：输入信号的分辨率。
  - **可用型号**：全部
  - **备注**：默认禁用。
- **Colorimetry**
  - **描述**：输入信号的色度，例如 BT.709 或 BT.2020。
  - **可用型号**：DLA-Z1 以及 DLA-NX、NP 和 NZ 系列
  - **备注**：默认禁用。
- **Link Rate**
  - **描述**：输入信号的 HDMI 链路速率和通道配置。
  - **可用型号**：DLA-NP 和 NZ 系列
  - **备注**：默认禁用。

### 选择器

某些选择器的选项取决于具体型号。

- **Input**
  - **描述**：HDMI 输入。
  - **选项**：HDMI 1、HDMI 2
  - **可用型号**：全部
- **Installation Mode**
  - **描述**：安装模式。
  - **可用型号**：全部
  - **备注**：默认禁用。
- **Light Power**
  - **描述**：光源的功率级别。
  - **可用型号**：全部
  - **备注**：默认禁用。
- **Dynamic Control**
  - **描述**：动态控制设置。
  - **可用型号**：DLA-Z1 和 DLA-NZ 系列
  - **备注**：默认禁用。
- **Clear Motion Drive**
  - **描述**：Clear Motion Drive 设置。
  - **可用型号**：全部
  - **备注**：默认禁用。
- **Motion Enhance**
  - **描述**：Motion Enhance 设置。
  - **选项**：High、Low、Off
  - **可用型号**：DLA-X550R、X750R、X950R 及更新型号，但不包括 DLA-NZ500 和 NZ700
  - **备注**：默认禁用。
- **Anamorphic**
  - **描述**：变形镜头（anamorphic）设置。
  - **可用型号**：全部
  - **备注**：默认禁用。
- **HDR Processing**
  - **描述**：HDR 处理设置。
  - **可用型号**：DLA-NX、NP 和 NZ 系列
  - **备注**：默认禁用。
- **Picture Mode**
  - **描述**：画面模式。
  - **可用型号**：全部
  - **备注**：默认禁用。

### 开关

- **E-Shift**
  - **描述**：打开或关闭 E-Shift。
  - **可用型号**：DLA-X500R、X700R、X900R 及更新型号，但不包括 DLA-NX5、NX7、NP5、NZ500 和 NZ700
  - **备注**：默认禁用。
- **Low latency mode**
  - **描述**：打开或关闭低延迟模式。
  - **可用型号**：DLA-X570R、X770R、X970R 及更新型号，但不包括 DLA-NZ500 和 NZ700
  - **备注**：默认禁用。

## JVC Projector 自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：投影仪开启时调暗灯光

当 **Power** 二进制传感器变为开启时，此自动化会激活一个灯光场景。

- **触发器**：实体：状态
  - **目标**：JVC Projector Power（`binary_sensor.jvc_projector_power`）
  - **到**：On
- **动作**：激活场景
  - **目标**：Theater lights（`scene.theater_lights`）

{% details "投影仪开启时调暗灯光的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dim the lights when the projector turns on"
  triggers:
    - trigger: state
      entity_id: binary_sensor.jvc_projector_power
      to: "on"
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.theater_lights
{% endexample %}

{% enddetails %}

## 数据更新

当投影仪处于开启、预热或冷却状态时，该集成每 5 秒{% term polling "polling 轮询" %}一次投影仪；处于待机状态时每 10 秒轮询一次。**Input** 选择器和 **Light Time** 传感器仅在投影仪开启时更新。其他设置和信号信息仅在投影仪开启并接收到信号时更新。当信号丢失时，这些信息会被清除，直到信号恢复。

## 已知限制

- 投影仪一次只接受一个网络控制连接。其他保持连接打开的控制器（例如控制系统或校准软件）可能导致连接错误。

## 故障排除

{% details "连接失败" %}

### 症状：“连接失败”

设置集成时，表单显示“连接失败”消息。

#### 描述

Home Assistant 无法通过您输入的主机和端口访问投影仪。

#### 解决方法

1. 确保投影仪已接通电源，并且其 LAN 端口已连接到与 Home Assistant 相同的网络。
2. 检查您输入的 **Host** 和 **Port**。
3. 确保没有其他控制器连接到投影仪。请参阅[已知限制](#known-limitations)。

{% enddetails %}

{% details "身份验证无效" %}

### 症状：“身份验证无效”

设置集成时，表单显示“身份验证无效”消息。

#### 描述

您输入的密码与投影仪上设置的网络密码不匹配。

#### 解决方法

1. 在投影仪的网络设置中检查网络密码。
2. 在 **Password** 字段中输入相同的密码。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
