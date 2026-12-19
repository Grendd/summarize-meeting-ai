import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({ baseDirectory: __dirname });

export default [
	...compat.extends("eslint:recommended"),
	...compat.extends("next/core-web-vitals", "next/typescript"),
	{
		rules: {
			indent: ["error", "tab", { SwitchCase: 1 }],
			"array-callback-return": "error",
			"arrow-body-style": ["error", "as-needed"],
			"curly": ["error", "all"],
			"default-case-last": "error",
			"eqeqeq": ["error", "always"],
			"no-console": "warn",
			"no-duplicate-imports": "error",
			"no-var": "error",
			"object-shorthand": ["error", "always"],
			"prefer-const": "error",
			"prefer-template": "error",
		},
	},
];
