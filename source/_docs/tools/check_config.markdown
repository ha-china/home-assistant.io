---
title: "check_config"
description: "用于检查当前配置的脚本"
related:
  - docs: /docs/configuration/#validating-the-configuration
    title: 验证配置
---

在启动 Home Assistant 之前，测试对 {% term "`configuration.yaml`" %} 文件的任何更改。此脚本允许你在无需重启 Home Assistant 的情况下测试更改。

```bash
hass --script check_config
```

该脚本还有更多选项，例如检查不在默认目录中的配置文件，或显示你的密钥（secrets）以便调试。

```bash
$ hass --script check_config -h
usage: hass [-h] [--script {check_config}] [-c CONFIG] [-i [INFO]] [-f] [-s] [--json] [--fail-on-warnings]

Check Home Assistant configuration.

optional arguments:
  -h, --help            show this help message and exit
  --script {check_config}
  -c CONFIG, --config CONFIG
                        Directory that contains the Home Assistant
                        configuration
  -i [INFO], --info [INFO]
                        Show a portion of the config
  -f, --files           Show used configuration files
  -s, --secrets         Show secret information
  --json                Output JSON format
  --fail-on-warnings    Exit non-zero if warnings are present
```
