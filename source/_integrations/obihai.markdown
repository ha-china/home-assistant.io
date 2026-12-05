---
description: 将您的 Obihai 设备集成到 Home Assistant 的说明。
ha_release: 0.99
ha_domain: obihai
---

**Obihai** {% term integration %} 集成允许您查看 [Obihai 设备](https://www.obitalk.com/info/products#home_section) 的通话状态。

{% include integrations/config_flow.md %}

{% configuration_basic %}
host:
  description: Obihai 设备的 IP 地址
username:
  description: Obihai 设备的用户名。
password:
  description: Obihai 设备的密码。
{% endconfiguration_basic %}

以下是使用 `user` 账户时预期会出现的传感器及其预期状态列表：

- 设备是否需要重启的传感器（`True` 或 `False`）
- 每个已配置服务的传感器（`0` 表示无通话，`1` 表示有通话，`2` 表示呼叫等待/三方通话）
- 上次重启日期的传感器
- 通话方向的传感器（`No Active Calls`、`Inbound Call` 或 `Outbound Call`）

除上述列表外，`admin` 账户还可以看到以下传感器：

- Obihai 服务状态（`Normal`、`Down` 或来自 Obihai 网络的其他状态）
- 每个使用中的电话端口的传感器（`On Hook`、`Off Hook` 和 `Ringing`）
- 最后来电者姓名和号码的传感器（这也是当前来电，如果没有提供数据则显示 `--`）

您还会看到每个已配置 Obihai 的重启按钮，按下该按钮将重启 Obihai。
