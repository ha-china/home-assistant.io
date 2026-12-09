---
description: 将硬盘温度信息集成到 Home Assistant 中的说明。
ha_release: 0.32
ha_domain: hddtemp
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**hddtemp** {% term integration %} 使用 [HDDTemp](https://savannah.nongnu.org/projects/hddtemp) 提供的数据。

## 设置

需要 `hddtemp` 在本地或远程系统上以守护进程模式启动或运行。

```bash
hddtemp -dF
```

## 配置

要在您的安装中设置 HDDTemp，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: hddtemp
    disks:
      - /dev/sda1
```

{% configuration %}
name:
  description: 在前端使用的友好名称。
  required: false
  default: HD Temperature
  type: string
host:
  description: "`hddtemp` 运行的主机。"
  required: false
  default: localhost
  type: string
port:
  description: "`hddtemp` 使用的端口。"
  required: false
  default: 7634
  type: integer
disks:
  description: "要监控的磁盘。例如：`/dev/sda1`。"
  required: false
  type: list
{% endconfiguration %}
