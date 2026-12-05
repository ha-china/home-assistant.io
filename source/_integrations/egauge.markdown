---
description: eGauge 能源监测器
ha_release: 2026.1
ha_domain: egauge
related:
  - url: https://www.egauge.net/
    title: eGauge 主页
---

**eGauge** {% term integration %} 集成用于与 [eGauge 能源监测器](https://www.egauge.net) 集成。eGauge 为住宅和商业应用提供能源监测器，通常与太阳能装置配合使用。eGauge 集成可以将 eGauge 设备的传感器读数接入 Home Assistant，包括可与能源仪表盘配合使用的电表。

## 支持的设备

此集成支持所有运行 4.2 或更新固件版本的 eGauge 能源监测器。有关如何检查和升级 eGauge 设备固件的说明，请参阅 [eGauge 知识库](https://kb.egauge.net/configuration/how-to-check-and-upgrade-firmware)。

## 前提条件

### 为 Home Assistant 创建只读用户账户

此设置是可选的，但作为安全最佳实践推荐执行。

1. 进入 eGauge 的网页仪表盘。
2. 选择 **Settings**（设置），然后选择 **Access Control**（访问控制）。
3. 添加一个新用户，权限设置为 **Allowed to view all data and settings**（允许查看所有数据和设置）。
4. 选择 **Save**（保存）。
5. 选择 **Change Password**（更改密码）为新账户创建密码。

### 配置 eGauge 寄存器

此设置是可选的，但若要与能源仪表盘集成则必须执行。

虽然 eGauge 电表通常配置为测量净用电量，但 Home Assistant 需要单独的传感器来分别测量消耗和产生的电能。本节介绍如何针对常见安装方式配置 eGauge 以产生这些测量数据。

请查阅 [eGauge 配置指南](https://www.egauge.net/media/support/docs/config-guide.pdf) 或咨询您的安装人员，以确定您使用的是哪种安装类型。首先，按照指南中的基本配置说明操作。然后，您需要创建 `grid_in` 和 `grid_out` 寄存器供 Home Assistant 使用。请注意，您可以随意命名这些寄存器；您将在能源仪表盘的配置界面中选择它们。

#### 分相反向馈电（Split-phase back-fed）

在这种安装方式中，太阳能逆变器接入您的配电盘。

- `grid_in  = [= ] [Power (W)] max(0, $"grid")`
- `grid_out = [= ] [Power (W)] max(0, -$"grid")`

#### 直接馈电（Direct-feed）

在这种安装方式中，太阳能逆变器直接馈入电网。

- `grid_in = [= ] [Power (W)] max(0, $"grid"-$"solar")`
- `grid_out = [= ] [Power (W)] max(0, $"solar"-$"grid")`

#### 其他安装方式

有关其他安装类型的前提条件，请查阅 [eGauge 配置指南](https://www.egauge.net/media/support/docs/config-guide.pdf)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "eGauge 设备的主机名或 IP 地址。"
Username:
    description: "Home Assistant 用于访问 eGauge 设备的用户名。该用户必须具有查看数据和设置的权限。"
Password:
    description: "所配置用户的密码。"
Uses an SSL certificate:
    description: "使用 SSL 与 eGauge 设备建立安全连接。如果不确定，请保持开启。"
Verify SSL certificate:
    description: "验证 eGauge 设备的 SSL 证书是否由受信任的证书颁发机构签名。默认情况下，eGauge 设备使用自签名证书，因此除非您已向 eGauge 上传了自定义证书，否则请保持关闭。"
{% endconfiguration_basic %}

## 支持的功能

**eGauge** 集成提供以下实体：

### 传感器

- **功率和电能**：eGauge 上的每个功率寄存器都会显示为两个 Home Assistant 传感器：一个报告当前功率，另一个报告累计总用电量。
- **电压**：eGauge 上的每个电压寄存器都会显示为一个 Home Assistant 传感器，以伏特（V）为单位报告电压。
**电流**：eGauge 上的每个电流寄存器都会显示为一个 Home Assistant 传感器，以安培（A）为单位报告电流。

### 数据更新

**eGauge** 集成每 30 秒{% term polling polls %}一次设备。

## 已知限制

- 此集成目前仅支持部分寄存器类型。支持的类型列表请参阅[传感器](#sensors)。
- 此集成目前为只读，无法修改 eGauge 设备上的设置。

## 故障排除

### 无法设置设备

#### 症状："Failed to connect"（连接失败）

尝试设置集成时，表单显示 "Failed to connect" 消息。

##### 解决方法

这意味着 Home Assistant 无法在所配置的主机上找到 eGauge 设备。请仔细检查主机名或 IP 地址，并确保可以从您的 Home Assistant 服务器访问它。您还可以检查“Verify SSL certificate”（验证 SSL 证书）是否已关闭，或者 eGauge 是否已配置为由 Home Assistant 服务器信任的证书颁发机构签名的自定义证书。

#### 症状："Invalid authentication"（身份验证无效）

尝试设置集成时，表单显示 "Invalid authentication" 消息。

##### 解决方法

这意味着 Home Assistant 使用提供的用户名和密码进行身份验证失败。请仔细检查所提供的凭据是否正确，以及所配置的用户是否具有查看数据和设置的权限。

### 传感器数值异常

请检查您的 eGauge 寄存器是否已针对您的安装方式正确配置。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
