---
description: 将 Netio 智能电源插座集成到 Home Assistant 的说明。
ha_release: 0.24
ha_domain: netio
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Netio** {% term integration %} 集成允许你控制和监控 [NETIO](https://www.netio-products.com/en/) 智能电源插座、插排和电源分配单元（PDU）。设备输出在 Home Assistant 中以 {% term switch %} 实体的形式呈现。带计量功能的输出还会提供 {% term sensor %} 实体。

该集成通过 NETIO 机器对机器（M2M）API 的 JSON 版本在本地与设备通信，该 API 在所有当前的 NETIO 设备（如 PowerCable、PowerBox、PowerPDU 和 PowerDIN）以及较旧的 Netio4 系列上均可用。

## 前提条件

在设置集成之前，必须在设备上启用 JSON M2M API：

1. 打开 NETIO 设备的网页界面。
2. 前往 **Settings** > **M2M API Protocols** > **JSON API**。
3. 启用 JSON API 并创建一个具有**读写**权限的账户。
4. 记下该账户的用户名和密码；设置集成时需要用到它们。请注意，这些凭据与登录网页界面所用的凭据是分开的。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 你的 NETIO 设备的主机名或 IP 地址。
Port:
  description: 设备上 JSON API 网络服务器的端口。
Username:
  description: 对 JSON API 具有读写权限的设备账户的用户名。
Password:
  description: 设备账户的密码。
Uses an SSL certificate:
  description: 使用 HTTPS 连接到设备。
Verify SSL certificate:
  description: 使用 HTTPS 时验证设备的 SSL 证书。
{% endconfiguration_basic %}

## 提供的实体

该集成为设备的每个输出提供一个开关实体，允许你打开和关闭输出。实体以设备上配置的输出名称命名。

并非所有 NETIO 设备都提供计量功能：例如 PowerCable 2Px、PowerBOX 3Px 或 PowerPDU 4Px 等型号仅支持开关，不提供传感器实体，而且在某些设备上只有部分输出具有计量功能。

对于具有计量功能的输出，该集成还会为瞬时负载、电流和功率因数以及电能计数器提供传感器实体。可用的测量项取决于设备型号和固件。例如，较旧的设备（如 PowerPDU 4C）仅提供可重置的 **energy** 计数器。

**energy** 传感器是可重置的计数器，而 **total energy** 传感器是不可重置的计数器。两者都测量所连接设备消耗的电能。你可以在[**能源**仪表盘](/home-assistant/docs/energy/individual-devices/)中将其中任一用作单个设备的用电量。

**reverse energy** 和 **total reverse energy** 传感器测量反向流动的电能。它们默认处于禁用状态。不要将它们用作单个设备的用电量。

## 数据更新

该集成每 30 秒轮询一次设备。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

之后可以在设备网页界面中删除该 JSON API 账户。

## 旧版 YAML 配置（已弃用）

此集成的先前版本使用基于 Telnet 的（KSHELL）M2M API，并通过 YAML 进行配置。此配置方法已被弃用，将在 Home Assistant 2027.3.0 中移除。请改为按照上述说明通过 UI 设置集成。

请注意，较旧的 Koukaam NETIO-230x 设备不提供 JSON API，仅通过已弃用的 YAML 配置提供支持。

{% details "Deprecated YAML configuration" %}

```yaml
# Example configuration.yaml entry
switch:
  - platform: netio
    host: 192.168.1.43
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    outlets:
      1: Free
      2: TV
      4: Lamp
```

{% configuration %}
host:
  description: "你的 Netio 插座的 IP 地址，例如 `http://192.168.1.32`。"
  required: true
  type: string
port:
  description: 与开关通信的端口。
  required: true
  default: 1234
  type: integer
username:
  description: 你的插座的用户名。
  required: true
  default: admin
  type: string
password:
  description: 你的插座的密码。
  required: true
  type: string
outlets:
  description: "所有插孔的列表。由编号和名称组成 [No.]: [Name]。"
  required: false
  type: list
{% endconfiguration %}

要从 Netio 设备获取推送更新，可以在设备界面中添加以下 Lua 代码，作为由 "Netio" "System variables updated" 触发并使用 'Always' 计划的动作：

```lua
-- this will send socket and consumption status updates via CGI
-- to given address. Associate with 'System variables update' event
-- to get consumption updates when they show up

local address='ha:8123'
local path = '/api/netio/<host>'


local output = {}
for i = 1, 4 do for _, what in pairs({'state', 'consumption',
                        'cumulatedConsumption', 'consumptionStart'}) do
    local varname = string.format('output%d_%s', i, what)
    table.insert(output,
        varname..'='..tostring(devices.system[varname]):gsub(" ","|"))
end end

local qs = table.concat(output, '&')
local url = string.format('http://%s%s?%s', address, path, qs)
devices.system.CustomCGI{url=url}
```

{% enddetails %}
