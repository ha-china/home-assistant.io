---
description: 集成 igloohome 智能门禁设备。
ha_release: 2025.2
ha_domain: igloohome
---

**igloohome** {% term integration %} 通过 [igloodeveloper API](https://igloocompany.stoplight.io/docs/igloohome-api/1w1cuv56ge5xq-overview) 让 Home Assistant 能够访问已配对的[智能门禁设备](https://www.igloohome.co/#products)。此集成的功能包括：

- 对于 [Bridge](https://www.igloohome.co/products/bridge) 拥有者：
  - 上锁/解锁/打开已连接到 Bridge 的锁。
  - 定期更新所有已连接设备的电池电量。

- 对于没有 Bridge 的用户：
  - 定期更新设备最近已知的电池电量。
    - 电池电量通过使用 igloohome 移动应用中的同步功能与设备进行更新。

## 前提条件

- 您拥有 igloohome 设备，并已将其配对到某个账户。
- 在 [iglooaccess](https://access.igloocompany.co/register) 上使用同一账户拥有有效订阅。

## 设置

在您注册并激活 [iglooaccess](https://access.igloocompany.co/register) 账户后：

- [登录](https://access.igloocompany.co/login)。
- 跳转到 [API 访问](https://access.igloocompany.co/api-access)。
- 创建一个名为 `Home Assistant` 的凭据。
- 复制 `Client ID` 和 `Client Secret`。
- 请妥善保管这些凭据，切勿与他人分享。
- 将此集成添加到您的 Home Assistant 实例。
- 当集成提示时，将 `Client ID` 和 `Client Secret` 复制到相应的文本字段中。
- 该集成将检索您账户下的设备，并在 Home Assistant 中为其创建条目。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Client ID:
  description: "由您的 iglooaccess 账户提供的 Client ID。"
  required: true
  type: string
Client secret:
  description: "由您的 iglooaccess 账户提供的 Client Secret。"
  required: true
  type: string
{% endconfiguration_basic %}

## 数据更新

该集成每小时 {% term polling polls %} igloohome 云端以获取电池电量。锁实体会显示假定的锁定状态。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}

## 故障排除

一些通用的故障排除步骤：

- 确保您的订阅仍然有效。

### 电池电量未更新

- 如果您使用 Bridge，请确保它已连接到正确的设备。
- 如果您没有 Bridge。请使用 igloohome 移动应用同步设备，然后重新加载与该设备关联的配置条目。

### 身份验证问题

- 验证您的 [API 凭据](https://access.igloocompany.co/api-access) 是否填写正确。
- 确保您的 API 凭据未过期或未被撤销。

### 无法上锁/解锁/打开锁

- 验证 Bridge 是否：
  - 已通电
  - 具有有效的互联网连接
  - 并且处于锁的蓝牙范围内
- 如果您更改了 Bridge 与锁之间的连接，请重新加载配置条目。
