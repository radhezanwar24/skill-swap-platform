"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Moon, Shield, Sun, User } from "lucide-react";
import { useTheme } from "next-themes";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    marketingEmails: false,
    profileVisibility: true,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, mounted, router]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary" />
      </div>
    );
  }

  const handleSettingChange = (key: keyof typeof settings) => {
    setSettings((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <h1 className="mb-8 text-3xl font-bold">Settings</h1>

      <Card className="mb-6 p-6">
        <h2 className="mb-4 flex items-center text-xl font-semibold">
          <Sun className="mr-2 h-5 w-5" />
          Appearance
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-base">Theme</Label>
            <p className="text-sm text-muted-foreground">
              Choose between light and dark theme.
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        </div>
      </Card>

      <Card className="mb-6 p-6">
        <h2 className="mb-4 flex items-center text-xl font-semibold">
          <Bell className="mr-2 h-5 w-5" />
          Notifications
        </h2>
        <div className="space-y-4">
          <SettingSwitch
            label="Email notifications"
            description="Receive email updates about account activity."
            checked={settings.emailNotifications}
            onChange={() => handleSettingChange("emailNotifications")}
          />
          <SettingSwitch
            label="Push notifications"
            description="Receive push notifications about matches and messages."
            checked={settings.pushNotifications}
            onChange={() => handleSettingChange("pushNotifications")}
          />
        </div>
      </Card>

      <Card className="mb-6 p-6">
        <h2 className="mb-4 flex items-center text-xl font-semibold">
          <Shield className="mr-2 h-5 w-5" />
          Privacy
        </h2>
        <div className="space-y-4">
          <SettingSwitch
            label="Profile visibility"
            description="Make your profile visible to other users."
            checked={settings.profileVisibility}
            onChange={() => handleSettingChange("profileVisibility")}
          />
          <SettingSwitch
            label="Marketing emails"
            description="Receive emails about new features and updates."
            checked={settings.marketingEmails}
            onChange={() => handleSettingChange("marketingEmails")}
          />
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 flex items-center text-xl font-semibold">
          <User className="mr-2 h-5 w-5" />
          Account
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-base">Account status</Label>
            <p className="text-sm text-muted-foreground">
              {isAuthenticated ? "Signed in" : "Sign in required"}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/login")}
          >
            Manage
          </Button>
        </div>
      </Card>
    </div>
  );
}

function SettingSwitch({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <Label className="text-base">{label}</Label>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
