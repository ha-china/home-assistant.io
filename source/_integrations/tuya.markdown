---
description: 关于如何在 Home Assistant 中设置 Tuya 集线器的说明。
ha_release: 0.74
ha_domain: tuya
---

**Tuya** {% term integration %} 集成可接入您已添加到 Tuya Smart 和 Tuya Smart Life 应用中的所有 Powered by Tuya 设备。

Tuya 集成支持所有 Home Assistant 平台，但锁（lock）和遥控器（remote）平台除外。

## 前提条件

您需要安装 Tuya Smart 或 Smart Life 应用，并已创建账户，且至少向该账户添加了一台设备。

在设置过程中，您需要：
- 第二块屏幕（如手机、平板电脑或另一台电脑），用于显示配置过程中出现的二维码
- 在移动设备上安装 Smart Life 或 Tuya Smart 应用，用于扫描二维码

如果您有蓝牙设备，请通过 Tuya 蓝牙或多模网关将其添加到应用中，而不是直接通过手机添加。更多信息，请参阅[蓝牙设备不可用](#bluetooth-device-is-unavailable)。

### 获取登录所需的用户码（User Code）

要登录，您需要从 Smart Life / Tuya Smart 应用中获取您的**用户码（User Code）**。您可以通过打开应用并按以下步骤找到它：

1. 在标签栏中，选择 **Me**。
2. 选择右上角的 **⚙️（齿轮）** 图标。
3. 点击 **Account and Security**。
4. 在底部将显示**用户码（User Code）**；设置此集成时需要用到它。

{% include integrations/config_flow.md %}

### 扫描二维码

要在 Smart Life 应用中扫描二维码：
1. 打开 Smart Life 应用
2. 点击 **+** 按钮或 **Add Device**
3. 选择 **Scan** 或寻找二维码扫描选项
4. 扫描 Home Assistant 屏幕上显示的二维码

通过 Smart Life 或 Tuya Smart 应用向您的 Tuya 账户添加新设备后，您需要在 Home Assistant 中重新加载 Tuya 集成，新设备才会出现：

1. 前往 **{% my integrations title="Settings > Devices & services" %}**
2. 找到 Tuya 集成
3. 点击三点菜单
4. 选择 **重新加载**

## Child devices

Tuya devices with more than one channel, such as multi-gang switches, power strips, water valve controllers, and energy meters, are added with a [child device](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices) for each channel, named `Channel 1`, `Channel 2`, and so on.
Home Assistant shows the entities of a child device with the name of the parent device in front.
To tell the channels apart, you can [rename a child device](/home-assistant/docs/configuration/customizing-entities/#renaming-a-device), for example to `Lamp`, or [assign it its own area](/home-assistant/docs/organizing/areas/#to-assign-a-device-to-an-area).
When a child device has its own area, Home Assistant leaves out the name of the parent device.

## Scenes

Tuya 在其应用中支持场景。这些场景允许触发各种设备的一些较复杂模式，例如灯光变化效果。在 Tuya 应用中创建的场景将在集成下次更新时自动出现在 Home Assistant 的场景列表中。

{% include integrations/actions.md %}

## 故障排除

### 不支持的设备或缺少设备功能

此集成依赖于 Tuya 提供的官方 [Python SDK](https://github.com/tuya/tuya-device-sharing-sdk)，该 SDK 并未公开 SmartLife 中可用的所有功能。

SDK 提供的数据点可在 Home Assistant 设备诊断 JSON 文件中查看，位于 `status`、`status_range` 和 `function` 键下：

1. 前往 **{% my integrations title="Settings > Devices & services" %}**
2. 找到 Tuya 集成
3. 选择该设备
4. 在设备信息下方，点击三点菜单
5. 选择 **下载诊断**
6. 打开诊断文件，手动检查 `status`、`status_range` 和 `function` 键

如果 `status`、`status_range` 和 `function` 均为空，则 Home Assistant 中仅提供在 Tuya 内部声明的场景（如果有的话）。

### 集成在每次重新加载后都要求重新认证

当 Tuya 更新 iot.tuya.com 的条款和条件时，该集成将要求反复认证。

要解决此问题：

1. 登录 [iot.tuya.com](https://iot.tuya.com)，并接受条款和条件。
2. 重启 Home Assistant。
3. 重新配置 Tuya 集成。

### 不支持喂食器的喂食计划


#### 症状：“喂食器不受支持”警告

Home Assistant 显示警告，提示此特定喂食器不受支持。

#### 描述

喂食器依赖于 [tuya-device-handlers](https://github.com/home-assistant-libs/tuya-device-handlers) 根据喂食器的 `product_id` 进行集成。

#### 解决方法

使用从 iot.tuya.com 的 QueryThingsDataModel API 结果（位于 Cloud / API Explorer / Device Control 下）中获取的信息，向 [tuya-device-handlers](https://github.com/home-assistant-libs/tuya-device-handlers) 提交一个 issue。

### 蓝牙设备不可用

#### 症状：蓝牙设备上的实体显示“不可用”

该设备在 Tuya Smart 或 Smart Life 应用中可以正常工作，但其实体在 Home Assistant 中不可用。

#### 描述

此集成仅与 Tuya 云通信。它不使用 Home Assistant 的蓝牙集成或蓝牙代理。应用之所以能工作，是因为您的手机通过蓝牙直接连接到设备，而 Home Assistant 依赖的是 Tuya 云报告的内容。

#### 解决方法

1. 如果设备已直接与您的手机配对，请改为通过 Tuya 蓝牙或多模网关将其添加到应用中。
2. 如果它已经通过网关连接，请确保网关和设备在应用中显示为在线。
3. 如果它们显示在线但实体仍然不可用，请[提交一个 issue](https://github.com/home-assistant/core/issues) 并附上设备诊断信息。
