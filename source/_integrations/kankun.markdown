---
description: Kankun SP3 Wi-Fi 开关的使用说明
ha_release: 0.36
ha_domain: kankun
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Kankun** {% term integration %} 集成允许您控制定制版的 Kankun SP3 Wi-Fi 开关。这些开关经过修改，加入了 [json.cgi](https://github.com/homedash/kankun-json/blob/master/cgi-bin/json.cgi) 脚本以提供 HTTP API。
所需修改的详细信息曾发布在现已关闭的 HomeAutomationForGeeks 网站上，但幸运的是我们仍可以通过
[archive.org 链接](https://web.archive.org/web/20170628063659/http://www.homeautomationforgeeks.com/openhab_http.shtml) 访问这些信息
（请务必按照上面的链接安装 JSON 版本的脚本）。

## 配置

要启用该集成，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下几行代码。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  platform: kankun
  switches:
    bedroom_heating:
      host: hostname_or_ipaddr
```

{% configuration %}
switches:
  description: 包含所有 Kankun 开关的数组。
  required: true
  type: map
  keys:
    identifier:
      description: Kankun 开关的名称（slug 格式）。可以添加多个条目。
      required: true
      type: map
      keys:
        host:
          description: 开关在本地网络中的主机名或 IP 地址。
          required: true
          type: string
        name:
          description: 开关的友好名称。
          required: false
          type: string
        port:
          description: HTTP 连接端口。
          required: false
          default: 80
          type: integer
        path:
          description: CGI 脚本的路径。
          required: false
          default: "/cgi-bin/json.cgi"
          type: string
        username:
          description: 用于基本认证（basic authentication）的用户名。
          required: false
          type: string
        password:
          description: 用于基本认证（basic authentication）的密码。
          required: false
          type: string
{% endconfiguration %}
