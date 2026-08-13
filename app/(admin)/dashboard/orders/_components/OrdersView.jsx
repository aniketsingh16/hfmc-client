"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import LinearProgress from "@mui/material/LinearProgress";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import {
  ORDER_STATUSES,
  STATUS_INTENT,
  STATUS_LABEL,
  dateChip,
  moneyExact,
} from "../../../_lib/format";

function DateChip({ date }) {
  const { month, day } = dateChip(date);
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        width: 56,
        height: 56,
        flexShrink: 0,
        borderRadius: 2,
        backgroundColor: "grey.100",
      }}
    >
      <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.2 }}>
        {month}
      </Typography>
      <Typography variant="h6" sx={{ lineHeight: 1.1 }}>
        {day}
      </Typography>
    </Stack>
  );
}

export default function OrdersView({ orders, total, counts, status, search, sort }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchDraft, setSearchDraft] = useState(search);

  // Keep the input in step when navigation changes the URL from elsewhere
  // (back button, a link), without fighting the user mid-keystroke.
  useEffect(() => setSearchDraft(search), [search]);

  const pushParams = useCallback(
    (changes) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(changes).forEach(([key, value]) => {
        if (!value || value === "all") params.delete(key);
        else params.set(key, value);
      });
      startTransition(() =>
        router.replace(`/dashboard/orders?${params.toString()}`, { scroll: false }),
      );
    },
    [router, searchParams],
  );

  // Debounce so a typed order number is one query, not one per character.
  useEffect(() => {
    if (searchDraft === search) return undefined;
    const timer = setTimeout(() => pushParams({ search: searchDraft }), 350);
    return () => clearTimeout(timer);
  }, [searchDraft, search, pushParams]);

  return (
    <Card>
      <Tabs
        value={status}
        onChange={(_, value) => pushParams({ status: value })}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ px: 3, borderBottom: "1px solid", borderColor: "divider" }}
      >
        <Tab value="all" label={`All (${total})`} />
        {ORDER_STATUSES.map((value) => (
          <Tab
            key={value}
            value={value}
            label={`${STATUS_LABEL[value]}${counts[value] ? ` (${counts[value]})` : ""}`}
          />
        ))}
      </Tabs>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{ p: 3 }}
        alignItems={{ md: "center" }}
      >
        <TextField
          fullWidth
          value={searchDraft}
          onChange={(event) => setSearchDraft(event.target.value)}
          placeholder="Search by order number"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          select
          label="Sort By"
          value={sort}
          onChange={(event) => pushParams({ sort: event.target.value })}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="newest">Newest</MenuItem>
          <MenuItem value="oldest">Oldest</MenuItem>
        </TextField>
      </Stack>

      {isPending && <LinearProgress />}

      <Divider />

      {orders.length === 0 ? (
        <Box sx={{ p: 6, textAlign: "center" }}>
          <Typography variant="body2" color="text.secondary">
            No orders match this filter.
          </Typography>
        </Box>
      ) : (
        orders.map((order, index) => (
          <Box key={order.orderId}>
            {index > 0 && <Divider />}
            <Stack
              direction="row"
              alignItems="center"
              spacing={2}
              sx={{ px: 3, py: 2, transition: "background-color .15s ease", "&:hover": { backgroundColor: "grey.50" } }}
            >
              <DateChip date={order.createdAt} />

              <Stack sx={{ flexGrow: 1, minWidth: 0 }} spacing={0.25}>
                <Typography variant="subtitle2" noWrap>
                  {order.orderNumber}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {order.customerName} · {moneyExact(order.total)}
                </Typography>
              </Stack>

              <Chip
                size="small"
                label={STATUS_LABEL[order.status] ?? order.status}
                color={STATUS_INTENT[order.status] ?? "default"}
                variant="outlined"
              />
            </Stack>
          </Box>
        ))
      )}
    </Card>
  );
}
