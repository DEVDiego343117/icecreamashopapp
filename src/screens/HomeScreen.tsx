import { CategoryChip } from '@src/components/CategoryChip';
import { HeroBanner } from '@src/components/HeroBanner';
import { ProductCard } from '@src/components/ProductCard';
import { ProductCardSkeleton } from '@src/components/Skeleton';
import { SearchBar } from '@src/components/SearchBar';
import { SectionHeader } from '@src/components/SectionHeader';
import { getAllCategorias } from '@src/database/repositories/categorias';
import {
  getAllProductos,
  getFeaturedProductos,
  getPopularProductos,
  getProductosByCategoria,
  searchProductos,
} from '@src/database/repositories/productos';
import type { Categoria, Producto } from '@src/database/types';
import { useRootNavigation } from '@src/hooks/useAppNavigation';
import type { HomeScreenProps } from '@src/navigation/types';
import { colors, spacing, typography } from '@src/styles/theme';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen(_props: HomeScreenProps) {
  const rootNav = useRootNavigation();
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [products, setProducts] = useState<Producto[]>([]);
  const [featured, setFeatured] = useState<Producto[]>([]);
  const [popular, setPopular] = useState<Producto[]>([]);

  const loadData = useCallback(() => {
    setCategorias(getAllCategorias());
    setFeatured(getFeaturedProductos(6));
    setPopular(getPopularProductos(8));
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (search.trim()) {
      setProducts(searchProductos(search));
      return;
    }
    if (selectedCategory) {
      setProducts(getProductosByCategoria(selectedCategory));
      return;
    }
    setProducts(getAllProductos());
  }, [search, selectedCategory]);

  const gridData = useMemo(() => products, [products]);

  const openProduct = (productId: number) => {
    rootNav.navigate('ProductDetail', { productId });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Green Scoop</Text>
            <Text style={styles.headline}>¿Qué scoop te apetece hoy?</Text>
          </View>
        </View>

        <SearchBar value={search} onChangeText={setSearch} />
        <HeroBanner />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categories}
        >
          <CategoryChip
            label="Todos"
            selected={selectedCategory === null && !search}
            onPress={() => {
              setSelectedCategory(null);
              setSearch('');
            }}
          />
          {categorias.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={cat.nombre}
              selected={selectedCategory === cat.id}
              onPress={() => {
                setSearch('');
                setSelectedCategory(cat.id);
              }}
            />
          ))}
        </ScrollView>

        {!search && (
          <>
            <SectionHeader title="Recomendados saludables" />
            <FlatList
              horizontal
              data={featured}
              keyExtractor={(item) => `feat-${item.id}`}
              renderItem={({ item }) => (
                <ProductCard
                  product={item}
                  variant="horizontal"
                  onPress={() => openProduct(item.id)}
                />
              )}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carousel}
            />

            <SectionHeader title="Populares" />
            <FlatList
              horizontal
              data={popular}
              keyExtractor={(item) => `pop-${item.id}`}
              renderItem={({ item }) => (
                <ProductCard
                  product={item}
                  variant="horizontal"
                  onPress={() => openProduct(item.id)}
                />
              )}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carousel}
            />
          </>
        )}

        <SectionHeader
          title={search ? 'Resultados' : 'Todos los productos'}
        />

        {loading ? (
          <View style={styles.grid}>
            {[1, 2, 3, 4].map((i) => (
              <View key={i} style={styles.gridItem}>
                <ProductCardSkeleton />
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.grid}>
            {gridData.map((item) => (
              <View key={item.id} style={styles.gridItem}>
                <ProductCard
                  product={item}
                  onPress={() => openProduct(item.id)}
                />
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: spacing.lg },
  header: { marginBottom: spacing.lg },
  greeting: { ...typography.caption, color: colors.primary, fontWeight: '700' },
  headline: { ...typography.h1, color: colors.text, marginTop: 4 },
  categories: { marginVertical: spacing.md },
  carousel: { paddingBottom: spacing.sm },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.xs,
  },
  gridItem: { width: '50%' },
});
