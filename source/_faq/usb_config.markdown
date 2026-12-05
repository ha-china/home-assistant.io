---
title: "Wi-Fi 需要一直插着 USB 存储棒吗？"
description: "不需要。USB CONFIG 存储棒只在导入网络配置文件时使用一次，之后即可移除。"
ha_category: Home Assistant
---

不需要。USB `CONFIG` 存储棒只使用一次，用于将网络配置文件导入 `/etc/NetworkManager/system-connections/`。之后，你就可以安全地将其移除。没有存储棒，Home Assistant 也会记住你的 Wi-Fi 设置。
