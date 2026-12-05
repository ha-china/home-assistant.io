---
description: 如何在 Home Assistant 中集成 Open Hardware Monitor 的说明。
ha_release: 0.48
ha_domain: openhardwaremonitor
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Open Hardware Monitor** {% term integration %} 集成使用你安装的 [Open Hardware Monitor](https://openhardwaremonitor.org/) 作为传感器数据来源，用于显示系统信息。

## Setup

OpenHardwareMonitor 必须在主机上运行，并启用“Remote web server”（远程 Web 服务器）。你还需要在主机上打开入站端口（TCP 8085）。

在 Windows 上打开端口：

1. 进入控制面板、系统和安全以及 Windows 防火墙。
2. 选择**高级设置**，并在左侧窗格中选中**入站规则**。
3. 右键点击入站规则并选择新建规则。
4. 添加你需要打开的端口，然后点击下一步。
5. 在下一个窗口中添加协议（TCP）和端口号（8085），然后点击下一步。
6. 在下一个窗口中选择允许连接，然后点击下一步。
7. 根据需要选择网络类型，然后点击下一步。
8. 为规则命名，然后点击完成。

使用 `firewalld`（Linux）打开端口：

```bash
sudo firewall-cmd --permanent --add-port=8085/tcp
sudo firewall-cmd --reload
```

## Configuration

要将 Open Hardware Monitor 添加到你的安装中，请在你的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: openhardwaremonitor
    host: IP_ADDRESS
```

{% configuration %}
  host:
    description: 运行 Open Hardware Monitor 的系统的 IP 地址或主机名。
    required: true
    type: string
  port:
    description: Open Hardware Monitor API 的端口。默认为 8085。
    required: false
    type: integer
{% endconfiguration %}
