<script lang="ts">
	import { Field, FieldLabel } from "@ui-sdk/svelte/field";
	import {
		NumberInput,
		NumberInputControl,
		NumberInputDecrement,
		NumberInputGroup,
		NumberInputIncrement
	} from "@ui-sdk/svelte/number-input";
	import { Button } from "#lib/components/ui/button/index.js";
	import * as Dialog from "#lib/components/ui/dialog/index.js";
</script>

<svelte:head>
	<title>Dukat</title>
</svelte:head>

<!-- Placeholder: one control from each UI library, to be replaced by the calculator. -->
<main class="mx-auto flex min-h-svh max-w-md flex-col justify-center gap-6 p-6">
	<div class="grid gap-2">
		<h1 class="text-3xl font-semibold tracking-tight">Dukat</h1>
		<p class="text-muted-foreground">Kalkulator oszczędności jest w budowie.</p>
	</div>

	<Field class="grid gap-2">
		<FieldLabel class="text-sm font-medium">Kwota</FieldLabel>
		<NumberInput
			defaultValue={1000}
			min={0}
			step={100}
			locale="pl-PL"
			format={{ style: "currency", currency: "PLN", maximumFractionDigits: 0 }}
		>
			<NumberInputGroup
				class="flex h-9 overflow-hidden rounded-md border border-input shadow-xs focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50"
			>
				<NumberInputDecrement
					aria-label="Zmniejsz"
					class="w-9 hover:bg-muted data-disabled:opacity-50"
				>
					−
				</NumberInputDecrement>
				<NumberInputControl class="min-w-0 flex-1 text-center tabular-nums outline-none" />
				<NumberInputIncrement
					aria-label="Zwiększ"
					class="w-9 hover:bg-muted data-disabled:opacity-50"
				>
					+
				</NumberInputIncrement>
			</NumberInputGroup>
		</NumberInput>
	</Field>

	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>O projekcie</Button>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content>
			<Dialog.Header>
				<Dialog.Title>O projekcie</Dialog.Title>
				<Dialog.Description>
					Dukat porównuje OKI, IKE, IKZE, lokaty i konta oszczędnościowe.
				</Dialog.Description>
			</Dialog.Header>
		</Dialog.Content>
	</Dialog.Root>
</main>
