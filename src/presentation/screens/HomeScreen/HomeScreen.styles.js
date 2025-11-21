import { Dimensions, StyleSheet } from 'react-native';
import { theme } from '../../styles/theme';

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: "Montserrat_500Medium",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 24,
    fontFamily: "Montserrat_500Medium",
    marginBottom: 30,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F0EF",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 12,
    marginBottom: 28,
  },
  searchPlaceholder: {
    marginLeft: 8,
    fontSize: 16,
    color: "#817F7F",
    fontFamily: "Montserrat_400Regular",
  },
  categoriesTitle: {
    fontSize: 18,
    fontFamily: "Montserrat_500Medium",
  },
  categoryItem: {
    alignItems: "center",
    marginRight: 16,
  },
  categoryImg: {
    width: 80,
    height: 80,
    borderRadius: 15,
    backgroundColor: "#913127",
  },
  categoryText: {
    marginTop: 5,
    fontFamily: "Montserrat_400Regular",
  },
  cardWrapper: {
    marginRight: 16,
    alignItems: "center",
  },
  recipeImg: {
    width: 175,
    height: 175,
    borderRadius: 80,
    borderWidth: 4,
    borderColor: "#fff",
    backgroundColor: "#fff",
    zIndex: 10,
  },
  card: {
    backgroundColor: "#913127",
    borderRadius: 20,
    width: width * 0.6,
    height: 220,
    paddingTop: 90,
    paddingHorizontal: 16,
    paddingBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 9.8,
    elevation: 5,
    marginTop: -80,
  },
  cardContent: {
    width: "100%",
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  recipeName: {
    fontSize: 18,
    fontFamily: "Montserrat_500Medium",
    color: "#fff",
    flex: 1,
    marginRight: 10,
  },
  recipeCategory: {
    fontSize: 14,
    fontFamily: "Montserrat_400Regular",
    color: "#fff",
    marginTop: 4,
  },
  recipeIngredients: {
    fontSize: 14,
    fontFamily: "Montserrat_400Regular",
    color: "#fff",
    marginTop: 2,
  },
});