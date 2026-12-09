---
title: "Grandstream 主页"
description: 有关如何将 Grandstream 设备与 Home Assistant 集成的说明。
ha_categories:
  - security_safety.doorbells_intercoms
ha_release: 2026.11
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@wtxu-gs'
ha_domain: grandstream_home
ha_platforms:
  - sensor
ha_integration_type: device
ha_quality_scale: bronze
ha_zeroconf: true
---

**Grandstream Home** {% term integration %} 集成允许您将 [Grandstream](https://www.grandstream.com/) 设备与 Home Assistant 集成以进行监控。此集成支持门禁控制系统（GDS372x、GSC356X）。

## 支持的设备

此集成支持以下 Grandstream 设备类型：

### GDS/GSC 系列 - 门禁控制系统

具有 SIP 通话功能的门禁控制设备。

- GDS372x 系列设备
- GSC356X 系列设备

## 前提条件

- Grandstream 设备已连接到您的本地网络
- `gdsha` 账户的设备管理员凭据
- 设备必须可从您的 Home Assistant 实例访问
- 必须在设备上启用 Home Assistant 控制（适用于 GDS/GSC 设备）：

  1. 登录设备网页界面。
  2. 前往 **Access Control Settings** > **Basic Settings**。
  3. 启用 **Home Assistant** 选项并保存。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "您的 Grandstream 设备的 IP 地址或主机名。"
    required: true
    type: string
Password:
    description: "您的设备的管理员密码。用户名固定为 `gdsha`。"
    required: true
    type: string
Port:
    description: "您的设备的 HTTPS 端口。此字段会预填设备发现时获取的端口，默认为 443。"
    required: false
    type: integer
Verify SSL certificate:
    description: "验证您的设备的 SSL 证书。由于 Grandstream 设备使用自签名证书，此选项默认禁用。如果您的设备拥有有效证书，请启用它。"
    required: false
    type: boolean
{% endconfiguration_basic %}

## 支持的功能

### 传感器

此集成提供以下传感器实体：

#### GDS/GSC 设备

- **设备状态** - 设备的整体状态，显示为：
  - `available` - 设备空闲且有可用账户
  - `busy` - 设备当前正在通话中
  - `ringing` - 设备正在响铃
  - `preview` - 设备处于通话预览状态
  - `no_available_account` - 设备上没有可用账户
  - `offline` - 设备无法访问

## 已知限制

- 初始版本仅支持传感器。
- 设备发现需要您的网络上启用 mDNS/Zeroconf。
- 某些较旧的设备固件版本可能功能有限。

## 故障排除

### 无法连接到设备

{% details "设置期间出现连接错误" %}

在设置集成时，配置失败并出现“无法连接”错误，或设备显示为不可用。

要解决此问题，请尝试以下步骤：

1. 确认设备已通电并连接到网络。
2. 检查 IP 地址是否正确。
3. 确认您的 Home Assistant 实例可以访问该设备：

   ```bash
   ping <device-ip>
   ```
{% enddetails %}

### 传感器未更新

{% details "传感器数值过时或未更新" %}

要解决此问题，请尝试以下步骤：

1. 检查设备是否在线且可访问。
2. 确认设备固件为最新版本。
3. 检查 Home Assistant 日志中的错误：
   - 前往 **Settings** > **System** > **Logs**。
4. 尝试重新加载集成：
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 找到 **Grandstream Home**。
   - 选择三个点 {% icon "mdi:dots-vertical" %} 菜单。
   - 选择 **Reload**。
{% enddetails %}

### 身份验证错误

{% details "身份验证无效错误" %}

在设置集成期间或正常运行期间，设备因身份验证错误而变得不可用。

要解决此问题，请尝试以下步骤：

1. 确认密码正确（默认用户名：`gdsha`）。
2. 确认该账户未因多次登录失败而被锁定。
3. 如有必要，重置设备密码。
4. 确认在设备网页界面的 **Access Control Settings** > **Basic Settings** 下已启用 **Home Assistant** 选项。
{% enddetails %}

### Home Assistant 控制已禁用

{% details "Home Assistant 控制已禁用错误" %}

要解决此问题，请尝试以下步骤：

1. 登录设备网页界面。
2. 前往 **Access Control Settings** > **Basic Settings**。
3. 启用 **Home Assistant** 选项。
4. 保存设置并重试集成设置。
{% enddetails %}

## 安全注意事项

- 此集成将凭据本地存储在 Home Assistant 的配置存储中。请确保保护好您的备份，并限制对 Home Assistant 系统的访问。
- 与设备的通信默认使用 HTTPS（端口 443）。
- 尽可能保持 SSL 证书验证处于启用状态。如果您的设备使用自签名证书，您可以禁用验证，但这会降低安全性，仅在您了解相关风险的情况下才应使用。
- 完整功能需要管理员密码。
- 必须在设备上显式启用 Home Assistant 控制。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
