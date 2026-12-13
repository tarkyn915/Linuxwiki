# 终端

## kitty

### 安装

```bash
sudo dnf install kitty
sudo dnf install jetbrains-mono-fonts google-noto-sans-cjk-fonts
```

创建配置文件：

```bash
mkdir -p ~/.config/kitty
touch ~/.config/kitty/kitty.conf
```

### 配置

`~/.config/kitty/kitty.conf`：

```bash
font_family JetBrains Mono
font_size 16

background_opacity 0.7
window_padding_width 8

cursor_shape beam
cursor_blink_interval 0.5

enable_audio_bell no
bell_border_width 0

confirm_os_window_close 0

tab_bar_edge top
tab_bar_style powerline

background #1e1e2e
foreground #cdd6f4
cursor #f5e0e6

color0  #45475a
color1  #f38ba8
color2  #a6e3a1
color3  #f9e2af
color4  #89b4fa
color5  #f5c2e7
color6  #94e2d5
color7  #bac2de

color8  #585b70
color9  #f38ba8
color10 #a6e3a1
color11 #f9e2af
color12 #89b4fa
color13 #f5c2e7
color14 #94e2d5
color15 #a6adc8

hide_window_decorations no
window_border_width 1
active_border_color #585b70
inactive_border_color #313244
```
